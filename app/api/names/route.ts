import { NextResponse } from "next/server";
import { readFileSync, writeFileSync } from "fs";
import path from "path";
import mongoose from "mongoose";

const filePath = path.join(process.cwd(), "data.json");

function getData() {
  try {
    return JSON.parse(readFileSync(filePath, "utf-8"));
  } catch {
    return [];
  }
}

export async function GET() {
  const data = getData();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  const data = getData();
  await mongoose
    .connect(
      "mongodb://abc2fm_db_user:4BcPjR5phcARkzb@ac-90bg1wj-shard-00-00.t3rxz9b.mongodb.net:27017,ac-90bg1wj-shard-00-01.t3rxz9b.mongodb.net:27017,ac-90bg1wj-shard-00-02.t3rxz9b.mongodb.net:27017/?ssl=true&replicaSet=atlas-dxpf41-shard-0&authSource=admin&appName=Cluster0",
    )
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));
  data.push({ id: Date.now(), name: body.name });
  writeFileSync(filePath, JSON.stringify(data));
  return NextResponse.json({ success: true });
}
