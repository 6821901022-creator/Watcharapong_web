// บทบาทผู้ใช้งานในระบบโรงเรียน
export type UserRole = "student" | "teacher" | "director";

// รายการ role ที่อนุญาตให้เลือกตอนสมัครสมาชิก (ใช้ตรวจสอบฝั่ง backend ด้วย)
export const ALLOWED_ROLES: UserRole[] = ["student", "teacher", "director"];

// ชื่อ role ภาษาไทย ไว้ใช้แสดงผลหน้าเว็บ
export const ROLE_LABELS: Record<UserRole, string> = {
  student: "นักเรียน / นักศึกษา",
  teacher: "ครู / อาจารย์",
  director: "ผู้อำนวยการ",
};

// กำหนดรูปแบบข้อมูล User ที่จะเก็บใน MongoDB
export interface IUser {
  _id?: string;
  name: string;
  email: string;
  password: string; // เก็บเป็นค่าที่เข้ารหัสแล้วด้วย bcryptjs เท่านั้น ห้ามเก็บรหัสผ่านตรงๆ
  role: UserRole;
  studentClass?: string; // ใช้เฉพาะ role = student เช่น "ปวช.1/1"
  subject?: string; // ใช้เฉพาะ role = teacher เช่น "วิชาคอมพิวเตอร์"
  createdAt?: Date;
}

// ชื่อ collection ที่ใช้เก็บข้อมูล user ใน MongoDB
export const USERS_COLLECTION = "users";