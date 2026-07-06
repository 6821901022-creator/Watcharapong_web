"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link href="/">
          <span className="logo-icon">🏫</span>
          <span>
            วิทยาลัยเทคโนโลยีตัวอย่าง
            <span className="logo-sub">โปรเจกต์นักเรียน ปวช.</span>
          </span>
        </Link>
      </div>

      <div className="navbar-links">
        <Link href="/">หน้าแรก</Link>

        {status === "loading" && (
          <span className="navbar-loading">กำลังโหลด...</span>
        )}

        {status === "unauthenticated" && (
          <>
            <Link href="/login">เข้าสู่ระบบ</Link>
            <Link href="/register" className="btn-register">
              สมัครสมาชิก
            </Link>
          </>
        )}

        {status === "authenticated" && (
          <>
            <Link href="/dashboard">
              แดชบอร์ด ({session?.user?.name})
            </Link>
            <button
              className="btn-logout"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              ออกจากระบบ
            </button>
          </>
        )}
      </div>
    </nav>
  );
}