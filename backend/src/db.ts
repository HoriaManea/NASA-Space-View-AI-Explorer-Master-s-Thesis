const mongodb = require("mongodb");
const config = require("./config");

import type { Collection } from "mongodb";
import type { UserDoc } from "./types/models";

interface Collections {
  users: Collection<UserDoc>;
}

const client = new mongodb.MongoClient(config.mongodbUri);

let collections: Collections | null = null;

async function initDb(): Promise<void> {
  await client.connect();
  const database = client.db(config.dbName);

  const users = database.collection("users");

  await users.createIndex({ email: 1 }, { unique: true });

  collections = { users };
}

function getCollection(): Collections {
  if (!collections) {
    throw new Error("Database is not initialized: call initDb() at startu");
  }

  return collections;
}

module.exports = { initDb, getCollection };
