import cors from "cors";
import express from "express";
import { authRouter } from "./auth.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";

app.use(cors({ origin: webOrigin, credentials: true }));
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", message: "Express API is connected." });
});

app.use("/api/auth", authRouter);

app.listen(port, () => {
  console.log(`API listening at http://localhost:${port}`);
});
