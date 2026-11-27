import { createHmac, randomBytes, randomUUID, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { Router, type Request, type Response } from "express";

const scrypt = promisify(scryptCallback) as (password: string, salt: string, keylen: number) => Promise<Buffer>;

type StoredUser = { id: string; name: string; email: string; passwordHash: string; createdAt: string };
type PublicUser = Omit<StoredUser, "passwordHash">;

const dataFile = path.resolve(process.env.USERS_FILE ?? path.join(process.cwd(), "data", "users.json"));
const sessionSecret = process.env.SESSION_SECRET ?? "dev-only-insecure-secret-change-me";
const cookieName = "bytnext_session";
const sessionMaxAgeMs = 7 * 24 * 60 * 60 * 1000;
const isProduction = process.env.NODE_ENV === "production";

if (isProduction && !process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET must be set in production.");
}

// --- user store (JSON file; swap for a real database later) ---

let writeQueue: Promise<unknown> = Promise.resolve();

async function readUsers(): Promise<StoredUser[]> {
  try {
    return JSON.parse(await readFile(dataFile, "utf8")) as StoredUser[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

function withUsers<T>(fn: (users: StoredUser[]) => Promise<{ users?: StoredUser[]; result: T }>): Promise<T> {
  const run = writeQueue.then(async () => {
    const { users, result } = await fn(await readUsers());
    if (users) {
      await mkdir(path.dirname(dataFile), { recursive: true });
      await writeFile(dataFile, JSON.stringify(users, null, 2));
    }
    return result;
  });
  writeQueue = run.catch(() => undefined);
  return run;
}

// --- passwords ---

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const key = await scrypt(password, salt, 64);
  return `${salt}:${key.toString("hex")}`;
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, keyHex] = stored.split(":");
  if (!salt || !keyHex) return false;
  const expected = Buffer.from(keyHex, "hex");
  const actual = await scrypt(password, salt, expected.length);
  return timingSafeEqual(actual, expected);
}

// --- sessions (stateless signed cookie) ---

function sign(value: string): string {
  return createHmac("sha256", sessionSecret).update(value).digest("base64url");
}

function createSessionToken(userId: string): string {
  const payload = Buffer.from(JSON.stringify({ sub: userId, exp: Date.now() + sessionMaxAgeMs })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function readSessionUserId(request: Request): string | null {
  const header = request.headers.cookie ?? "";
  const raw = header.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${cookieName}=`));
  if (!raw) return null;
  const [payload, signature] = decodeURIComponent(raw.slice(cookieName.length + 1)).split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const { sub, exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { sub: string; exp: number };
    return exp > Date.now() ? sub : null;
  } catch {
    return null;
  }
}

function setSessionCookie(response: Response, userId: string) {
  response.cookie(cookieName, createSessionToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction,
    maxAge: sessionMaxAgeMs,
    path: "/",
  });
}

function toPublic({ passwordHash: _passwordHash, ...user }: StoredUser): PublicUser {
  return user;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// --- routes ---

export const authRouter = Router();

authRouter.post("/signup", async (request, response) => {
  const name = String(request.body?.name ?? "").trim();
  const email = String(request.body?.email ?? "").trim().toLowerCase();
  const password = String(request.body?.password ?? "");

  if (!name) return void response.status(400).json({ error: "Please enter your name." });
  if (!emailPattern.test(email)) return void response.status(400).json({ error: "Please enter a valid email address." });
  if (password.length < 8) return void response.status(400).json({ error: "Password must be at least 8 characters." });

  const passwordHash = await hashPassword(password);
  const user = await withUsers(async (users) => {
    if (users.some((existing) => existing.email === email)) return { result: null };
    const created: StoredUser = { id: randomUUID(), name, email, passwordHash, createdAt: new Date().toISOString() };
    return { users: [...users, created], result: created };
  });

  if (!user) return void response.status(409).json({ error: "An account with this email already exists." });
  setSessionCookie(response, user.id);
  response.status(201).json({ user: toPublic(user) });
});

authRouter.post("/login", async (request, response) => {
  const email = String(request.body?.email ?? "").trim().toLowerCase();
  const password = String(request.body?.password ?? "");
  if (!email || !password) return void response.status(400).json({ error: "Email and password are required." });

  const user = (await readUsers()).find((existing) => existing.email === email);
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return void response.status(401).json({ error: "Incorrect email or password." });
  }

  setSessionCookie(response, user.id);
  response.json({ user: toPublic(user) });
});

authRouter.post("/logout", (_request, response) => {
  response.clearCookie(cookieName, { path: "/" });
  response.json({ ok: true });
});

authRouter.get("/me", async (request, response) => {
  const userId = readSessionUserId(request);
  const user = userId ? (await readUsers()).find((existing) => existing.id === userId) : undefined;
  if (!user) return void response.status(401).json({ user: null });
  response.json({ user: toPublic(user) });
});
