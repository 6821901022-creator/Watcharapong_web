import { getServerSession } from "next-auth";
import { authOptions } from "@/library/auth";
import { redirect } from "next/navigation";
import { getDb } from "@/library/mongodb";
import { USERS_COLLECTION, IUser } from "@/models/User";

export default async function TeacherDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any)?.role !== "teacher") {
    redirect("/dashboard");
  }

  const db = await getDb();
  const userDoc = await db
    .collection<IUser>(USERS_COLLECTION)
    .findOne({ email: session.user?.email ?? "" });

  // นับจำนวนนักเรียนทั้งหมดในระบบ (ตัวอย่างการ query ข้อมูลจริงจาก MongoDB)
  const studentCount = await db
    .collection<IUser>(USERS_COLLECTION)
    .countDocuments({ role: "student" });

  return (
    <div className="dashboard-container">
      <div className="dashboard-header teacher-theme">
        <h1>สวัสดีคุณครู {session.user?.name} 👋</h1>
        <p>แดชบอร์ดสำหรับครู / อาจารย์</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>🧑‍🎓 จำนวนนักเรียนในระบบ</h3>
          <p className="big-number">{studentCount} คน</p>
        </div>

        <div className="dashboard-card">
          <h3>📖 วิชาที่สอน</h3>
          <p>{userDoc?.subject || "ยังไม่ระบุวิชาที่สอน"}</p>
        </div>

        <div className="dashboard-card">
          <h3>✅ งานที่ต้องตรวจ</h3>
          <ul className="simple-list">
            <li>แบบฝึกหัดบทที่ 3 - ปวช.1/1</li>
            <li>รายงานกลุ่ม - ปวช.2/2</li>
          </ul>
        </div>

        <div className="dashboard-card">
          <h3>👤 ข้อมูลของฉัน</h3>
          <p>
            <strong>อีเมล:</strong> {session.user?.email}
          </p>
        </div>
      </div>
    </div>
  );
}