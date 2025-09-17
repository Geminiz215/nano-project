import { Transaction } from "@/models/transaction";
import { Collection, Db, ObjectId } from "mongodb";
import { connectToDatabase } from "../../db/conn";

async function getItemsCollection(): Promise<Collection<Transaction>> {
  const db: Db = await connectToDatabase();
  return db.collection<Transaction>("items");
}

export async function createItem(
  data: Omit<Transaction, "_id" | "createdAt" | "updatedAt">
): Promise<Transaction> {
  const collection = await getItemsCollection();
  const now = new Date();
  const doc: Transaction = { ...data, createdAt: now, updatedAt: now };
  const result = await collection.insertOne(doc);
  return { ...doc, _id: result.insertedId };
}

export async function getAllItems(
  page: number = 1,
  limit: number = 10,
  status?: string,
  order: "asc" | "desc" = "desc"
): Promise<{ data: Transaction[]; total: number }> {
  const collection = await getItemsCollection();
  const skip = (page - 1) * limit;

  // Filter
  const filter: Record<string, any> = {};
  if (status === "Success") filter.transactionStatus = "1";
  else if (status === "Failed") filter.transactionStatus = "0";

  // Sort
  const sort: Record<string, 1 | -1> = {
    transactionDate: order === "asc" ? 1 : -1,
  };

  const [data, total] = await Promise.all([
    collection.find(filter).sort(sort).skip(skip).limit(limit).toArray(),
    collection.countDocuments(filter),
  ]);

  return { data, total };
}

// GET ONE
export async function getOneItem(id: string): Promise<Transaction | null> {
  const collection = await getItemsCollection();
  return collection.findOne({ _id: new ObjectId(id) });
}

// UPDATE
export async function updateItem(
  id: string,
  data: Partial<Omit<Transaction, "_id" | "createdAt">>
): Promise<Transaction | null> {
  const collection = await getItemsCollection();
  const now = new Date();
  const result = await collection.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { ...data, updatedAt: now } },
    { returnDocument: "after" }
  );
  return result;
}

// DELETE
export async function deleteItem(id: string): Promise<boolean> {
  const collection = await getItemsCollection();
  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount === 1;
}
