"use client";

import { useEffect, useState, type FormEvent } from "react";
import { FaApple } from "react-icons/fa6";
import { LuX } from "react-icons/lu";

type AuthModalProps = { initialOpen?: boolean; showTrigger?: boolean; closeToHome?: boolean };
type User = { id: string; name: string; email: string };

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

async function authRequest(path: string, body?: Record<string, string>) {
  const response = await fetch(`${apiUrl}/api/auth/${path}`, {
    method: body ? "POST" : "GET",
    credentials: "include",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
  return data as { user: User };
}

export default function AuthModal({ initialOpen = false, showTrigger = true, closeToHome = false }: AuthModalProps) {
  const [open, setOpen] = useState(initialOpen);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [notice, setNotice] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    authRequest("me").then(({ user }) => setUser(user)).catch(() => setUser(null));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeToHome]); // eslint-disable-line react-hooks/exhaustive-deps

  function selectMode(next: "signin" | "signup") {
    setMode(next);
    setNotice("");
  }

  function closeModal() {
    if (closeToHome) window.location.href = "/";
    else setOpen(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setSubmitting(true);
    try {
      const { user } = mode === "signup"
        ? await authRequest("signup", form)
        : await authRequest("login", { email: form.email, password: form.password });
      setUser(user);
      setForm({ name: "", email: "", password: "" });
      if (closeToHome) window.location.href = "/";
      else setOpen(false);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function signOut() {
    await authRequest("logout", {}).catch(() => undefined);
    setUser(null);
  }

  const update = (field: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  return (
    <>
      {showTrigger && (user ? (
        <span className="signin-user">
          <span className="signin-user-name">Hi, {user.name.split(" ")[0]}</span>
          <button className="signin-link" type="button" onClick={signOut}>Sign out</button>
        </span>
      ) : (
        <button className="signin-link" type="button" onClick={() => { setNotice(""); setOpen(true); }}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M10 17l5-5-5-5M15 12H3m10-8h5a3 3 0 013 3v10a3 3 0 01-3 3h-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span>Sign in</span>
        </button>
      ))}
      {open && (
        <div className="auth-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
          <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
            <button className="auth-close" type="button" aria-label="Close dialog" onClick={closeModal}><LuX aria-hidden="true" /></button>
            <a className="auth-brand" href={closeToHome ? "/" : "#top"} onClick={() => { if (!closeToHome) setOpen(false); }}>BytNext</a>
            <p className="auth-eyebrow">YOUR BYTNEXT ACCOUNT</p>
            <h2 id="auth-title">{mode === "signin" ? "Welcome back." : "Create your account."}</h2>
            <p className="auth-description">{mode === "signin" ? "Sign in to continue to your workspace." : "Sign up to get started with BytNext."}</p>
            <div className="auth-tabs" role="tablist" aria-label="Account access">
              <button type="button" role="tab" aria-selected={mode === "signin"} className={mode === "signin" ? "active" : ""} onClick={() => selectMode("signin")}>Sign in</button>
              <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "active" : ""} onClick={() => selectMode("signup")}>Sign up</button>
            </div>
            <div className="auth-providers">
              <button type="button" onClick={() => setNotice("Google sign-in is not connected yet.")}><span className="google-g" aria-hidden="true">G</span>Continue with Google</button>
              <button type="button" onClick={() => setNotice("Apple sign-in is not connected yet.")}><FaApple aria-hidden="true" />Continue with Apple</button>
            </div>
            <div className="auth-divider"><span>or continue with email</span></div>
            <form className="auth-form" onSubmit={handleSubmit}>
              {mode === "signup" && (
                <label>
                  <span>Full name</span>
                  <input type="text" name="name" autoComplete="name" placeholder="Your full name" required value={form.name} onChange={update("name")} />
                </label>
              )}
              <label>
                <span>Email</span>
                <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required value={form.email} onChange={update("email")} />
              </label>
              <label>
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  minLength={mode === "signup" ? 8 : undefined}
                  placeholder={mode === "signup" ? "At least 8 characters" : "Enter your password"}
                  required
                  value={form.password}
                  onChange={update("password")}
                />
              </label>
              <button className="auth-submit" type="submit" disabled={submitting}>
                {submitting ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
              </button>
            </form>
            {notice ? <p className="auth-notice" role="status">{notice}</p> : <p className="auth-setup-note">{mode === "signup" ? "Use at least 8 characters for your password." : "Google and Apple sign-in are coming soon."}</p>}
          </section>
        </div>
      )}
    </>
  );
}
