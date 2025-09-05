// import { PrismaClient } from "@prisma/client";
import { PrismaClient } from "./generated/prisma/client"; // we manually install all this in the generated folder because  my alias @ is not working 
// we write this condition becuase we can check Here if instance of the client alerady exist then reuse it and if does not created then crate new one
export const db = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}
