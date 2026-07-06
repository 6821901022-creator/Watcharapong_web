import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb } from "@/library/mongodb";
import { USERS_COLLECTION, IUser, ALLOWED_ROLES, UserRole } from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, role, studentClass, subject } = await req.json();

    // ตรวจสอบข้อมูลเบื้องต้น
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { message: "กรุณากรอกข้อมูลให้ครบทุกช่อง" },
        { status: 400 }
      );
    }

    // เช็คว่า role ที่ส่งมาถูกต้องหรือไม่ (กัน user แก้ค่าจาก devtools ส่ง role มั่วๆ มา)
    if (!ALLOWED_ROLES.includes(role)) {
      return NextResponse.json(
        { message: "กรุณาเลือกสถานะผู้ใช้งานให้ถูกต้อง" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { message: "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const users = db.collection<IUser>(USERS_COLLECTION);

    // เช็คว่ามีอีเมลนี้ในระบบแล้วหรือยัง
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "อีเมลนี้ถูกใช้งานแล้ว" },
        { status: 409 }
      );
    }

    // เข้ารหัสผ่านด้วย bcryptjs ก่อนเก็บลง database (ห้ามเก็บรหัสผ่านตรงๆ เด็ดขาด)
    const hashedPassword = await bcrypt.hash(password, 10);

    await users.insertOne({
      name,
      email,
      password: hashedPassword,
      role: role as UserRole,
      studentClass: role === "student" ? studentClass || "" : undefined,
      subject: role === "teacher" ? subject || "" : undefined,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: "สมัครสมาชิกสำเร็จ" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง" },
      { status: 500 }
    );
  }
}