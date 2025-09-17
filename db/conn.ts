// lib/mongodb.ts
import { Db, MongoClient } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;
const DATABASE_NAME = process.env.DATABASE_NAME;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

declare global {
  var _mongoClientPromise: Promise<MongoClient>;
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;
client = new MongoClient(MONGODB_URI);
clientPromise = client.connect();

export async function connectToDatabase(): Promise<Db> {
  const client = await clientPromise;
  return client.db(DATABASE_NAME);
}
