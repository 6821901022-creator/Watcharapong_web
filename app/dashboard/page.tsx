import { getServerSession } from "next-auth";
import { authOptions } from "@/library/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const role = (session?.user as any)?.role;

  // เด้งไปหน้า dashboard ตาม role ของแต่ละคน
  if (role === "student") {
    redirect("/dashboard/student");
  } else if (role === "teacher") {
    redirect("/dashboard/teacher");
  } else if (role === "director") {
    redirect("/dashboard/director");
  } else {
    redirect("/login");
  }
}