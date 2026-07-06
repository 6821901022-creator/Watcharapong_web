import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

// path ที่ต้อง login ก่อนถึงจะเข้าได้
const protectedPaths = ["/profile", "/dashboard"];

// path ของแต่ละ role ที่ต้องเช็คว่า role ตรงกันจริงๆ ถึงจะเข้าได้
const rolePaths: Record<string, string> = {
  "/dashboard/student": "student",
  "/dashboard/teacher": "teacher",
  "/dashboard/director": "director",
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  // ตอนรันบน localhost (http) next-auth จะตั้งชื่อ cookie ว่า next-auth.session-token
  // แต่ถ้า deploy จริงบน https ชื่อ cookie จะเปลี่ยนเป็น __Secure-next-auth.session-token
  const token =
    request.cookies.get("next-auth.session-token")?.value ||
    request.cookies.get("__Secure-next-auth.session-token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const secretKey = new TextEncoder().encode(process.env.NEXTAUTH_SECRET);
    // ใช้ jose ตรวจสอบลายเซ็นของ token ว่าถูกต้องและยังไม่หมดอายุ
    const { payload } = await jwtVerify(token, secretKey);
    const userRole = payload.role as string | undefined;

    // เช็คเพิ่มว่า role ตรงกับหน้าที่จะเข้าหรือไม่ (กันนักเรียนแอบเข้าหน้า dashboard ครู/ผอ)
    for (const path in rolePaths) {
      if (pathname.startsWith(path) && userRole !== rolePaths[path]) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }

    return NextResponse.next();
  } catch (error) {
    console.log("Token ไม่ถูกต้องหรือหมดอายุ:", error);
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/profile/:path*", "/dashboard/:path*"],
};