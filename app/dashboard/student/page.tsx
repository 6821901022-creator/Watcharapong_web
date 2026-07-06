import { getServerSession } from "next-auth";
import { authOptions } from "@/library/auth";
import { redirect } from "next/navigation";
import { getDb } from "@/library/mongodb";
import { USERS_COLLECTION, IUser } from "@/models/User";

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any)?.role !== "student") {
    redirect("/dashboard");
  }

  // ดึงข้อมูลเพิ่มเติม (ห้องเรียน) จาก MongoDB มาแสดง
  const db = await getDb();
  const userDoc = await db
    .collection<IUser>(USERS_COLLECTION)
    .findOne({ email: session.user?.email ?? "" });

  return (
    <div className="dashboard-container">
      <div className="dashboard-header student-theme">
        <h1>สวัสดี, {session.user?.name} 👋</h1>
        <p>แดชบอร์ดสำหรับนักเรียน / นักศึกษา</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>📚 ตารางเรียน</h3>
          <p>ดูตารางเรียนประจำสัปดาห์ของคุณ (ข้อมูลตัวอย่าง)</p>
          <ul className="simple-list">
            <li>จันทร์ - วิชาคอมพิวเตอร์ธุรกิจ 08:30 น.</li>
            <li>อังคาร - วิชาภาษาอังกฤษ 10:00 น.</li>
            <li>พุธ - วิชาคณิตศาสตร์ 13:00 น.</li>
          </ul>
        </div>

        <div className="dashboard-card">
          <h3>📝 ผลการเรียน</h3>
          <p>ภาคเรียนล่าสุด เกรดเฉลี่ย (GPA): 3.45</p>
        </div>

        <div className="dashboard-card">
          <h3>📢 ประกาศจากโรงเรียน</h3>
          <p>ตรวจสุขภาพนักเรียนใหม่ ประจำปีการศึกษา 2569</p>
        </div>

        <div className="dashboard-card">
          <h3>👤 ข้อมูลของฉัน</h3>
          <p>
            <strong>อีเมล:</strong> {session.user?.email}
          </p>
          <p>
            <strong>ห้องเรียน:</strong> {userDoc?.studentClass || "ยังไม่ระบุ"}
          </p>
        </div>
      </div>
    </div>
  );
}