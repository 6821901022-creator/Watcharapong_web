import { getServerSession } from "next-auth";
import { authOptions } from "@/library/auth";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  // ถ้ายังไม่ login ให้เด้งกลับไปหน้า login (middleware.ts ก็ดักไว้อีกชั้นนึงแล้ว)
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="profile-container">
      <h1>โปรไฟล์ของฉัน</h1>

      <div className="profile-card">
        <div className="profile-avatar">
          {session?.user?.name?.charAt(0).toUpperCase()}
        </div>

        <div className="profile-info">
          <p>
            <strong>ชื่อ:</strong> {session?.user?.name}
          </p>
          <p>
            <strong>อีเมล:</strong> {session?.user?.email}
          </p>
        </div>
      </div>
    </div>
  );
}