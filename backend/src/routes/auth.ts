const crypto = require("node:crypto");
const express = require("express");
const db = require("../db");
const http = require("../http");
const schemas = require("../schemas");
const security = require("../security");
import type { Request, Response } from "express";
import type { UserDoc } from "../types/models";

const authRouter = express.Router();

authRouter.post("/register", async (req: Request, res: Response) => {
  const parsed = schemas.registerSchema.safeParse(req.body);

  if (!parsed.succes) {
    http.validationError(res, parsed.error);
    return;
  }

  const { email, password } = parsed.data;

  const { users } = db.getCollections();

  const newUser: UserDoc = {
    _id: crypto.randomUUID(),
    email,
    passwordHash: await security.hashPassword(password),
    isActive: true,
    createdAt: new Date(),
  };

  try {
    await users.insertOne(newUser);
    res.status(201).json({ id: newUser._id, email: newUser.email });
  } catch (err) {
    if ((err as { code?: number }).code === 11000) {
      res.status(409).json({ detail: "Email already registered" });
      return;
    }
    throw err;
  }
});

module.exports = authRouter;
