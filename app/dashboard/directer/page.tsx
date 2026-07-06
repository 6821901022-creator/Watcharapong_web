import { getServerSession } from "next-auth";
import { authOptions } from "@/library/auth";
import { redirect } from "next/navigation";
import { getDb } from "@/library/mongodb";
import { USERS_COLLECTION, IUser } from "@/models/User";

export default async function DirectorDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any)?.role !== "director") {
    redirect("/dashboard");
  }

  const db = await getDb();
  const users = db.collection<IUser>(USERS_COLLECTION);

  // สรุปจำนวนผู้ใช้งานแต่ละ role ในระบบทั้งหมด (ภาพรวมของ ผอ.)
  const studentCount = await users.countDocuments({ role: "student" });
  const teacherCount = await users.countDocuments({ role: "teacher" });
  const directorCount = await users.countDocuments({ role: "director" });

  // ดึงรายชื่อสมาชิกที่เพิ่งสมัครล่าสุด 5 คน
  const recentUsers = await users
    .find({})
    .sort({ createdAt: -1 })
    .limit(5)
    .toArray();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header director-theme">
        <h1>สวัสดีท่านผู้อำนวยการ {session.user?.name} 👋</h1>
        <p>แดชบอร์ดภาพรวมของโรงเรียน</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>🧑‍🎓 นักเรียน / นักศึกษา</h3>
          <p className="big-number">{studentCount} คน</p>
        </div>

        <div className="dashboard-card">
          <h3>👩‍🏫 ครู / อาจารย์</h3>
          <p className="big-number">{teacherCount} คน</p>
        </div>

        <div className="dashboard-card">
          <h3>🧑‍💼 ผู้บริหาร</h3>
          <p className="big-number">{directorCount} คน</p>
        </div>

        <div className="dashboard-card wide-card">
          <h3>🆕 สมาชิกที่สมัครล่าสุด</h3>
          <table className="simple-table">
            <thead>
              <tr>
                <th>ชื่อ</th>
                <th>สถานะ</th>
                <th>อีเมล</th>
              </tr>
            </thead>
            <tbody>
              {recentUsers.map((u) => (
                <tr key={u.email}>
                  <td>{u.name}</td>
                  <td>
                    {u.role === "student"
                      ? "นักเรียน"
                      : u.role === "teacher"
                      ? "ครู"
                      : "ผอ."}
                  </td>
                  <td>{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}