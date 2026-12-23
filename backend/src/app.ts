const express = require("express");
const config = require("./config");
const db = require("./db");
const authRouter = require("./routes/auth");

import type { Request, Response } from "express";

const app = express();

app.use(express.json({ limit: "10kb" }));

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Salut!" });
});

app.use("auth", authRouter);

async function main(): Promise<void> {
  await db.initDb();

  app.listen(config.port, () => {
    console.log(`API pornit pe http://localhost:${config.port}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
