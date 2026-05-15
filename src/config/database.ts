import mongoose, { Schema, Document } from "mongoose";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config({ path: path.resolve(__dirname, "../../.env") });
const MONGODB_URI = process.env.MONGODB_URI;

export async function connectDatabase() {
  if (!MONGODB_URI) {
    console.error("Erro ao acessar a URI");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI!);
    console.log("conectado com o banco de dados!");
  } catch (error: any) {
    console.error(error);
  }
}

export async function closeDatabase() {
  await mongoose.connection.close();
}
