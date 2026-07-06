import { MongoClient } from "mongodb";

// ตั้งค่าการเชื่อมต่อ MongoDB ที่รันอยู่ในเครื่อง (localhost)
const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
const dbName = process.env.MONGODB_DB || "web_login_db";

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (process.env.NODE_ENV === "development") {
  // โหมด development: เก็บ connection ไว้ใน global
  // เพื่อไม่ให้ hot reload ของ Next.js สร้าง connection ใหม่ซ้ำๆ
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // โหมด production: สร้าง connection ใหม่ตามปกติ
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

// ฟังก์ชันไว้เรียกใช้ database ในไฟล์อื่นๆ
export async function getDb() {
  const mongoClient = await clientPromise;
  return mongoClient.db(dbName);
}

export default clientPromise;