import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { getDb } from "@/library/mongodb";
import { USERS_COLLECTION, IUser } from "@/models/User";

// แปลง secret key (string) ให้เป็นรูปแบบที่ jose ใช้งานได้
function getSecretKey() {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) {
    throw new Error("กรุณาตั้งค่า NEXTAUTH_SECRET ใน .env.local");
  }
  return new TextEncoder().encode(secret);
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt", // ใช้ jwt เก็บ session (ไม่ต้องพึ่ง database session)
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "อีเมล", type: "text" },
        password: { label: "รหัสผ่าน", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("กรุณากรอกอีเมลและรหัสผ่าน");
        }

        const db = await getDb();
        const user = await db
          .collection<IUser>(USERS_COLLECTION)
          .findOne({ email: credentials.email });

        if (!user) {
          throw new Error("ไม่พบผู้ใช้งานนี้ในระบบ");
        }

        // ตรวจสอบรหัสผ่านโดยเทียบกับค่าที่เข้ารหัสไว้ด้วย bcryptjs
        const isValidPassword = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValidPassword) {
          throw new Error("รหัสผ่านไม่ถูกต้อง");
        }

        return {
          id: user._id?.toString() ?? "",
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      // ตอน login ครั้งแรก user จะมีค่า ให้เก็บ id และ role ไว้ใน token
      if (user) {
        token.id = (user as any).id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  // กำหนดให้ next-auth ใช้ jose ในการเข้ารหัส/ถอดรหัส token เอง
  // แทนการเข้ารหัสแบบ JWE เริ่มต้น เพื่อให้ middleware.ts ตรวจสอบ token ด้วย jose ได้โดยตรง
  jwt: {
    async encode({ token }) {
      const secretKey = getSecretKey();
      return await new SignJWT(token as Record<string, unknown>)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("30d")
        .sign(secretKey);
    },
    async decode({ token }) {
      if (!token) return null;
      try {
        const secretKey = getSecretKey();
        const { payload } = await jwtVerify(token, secretKey);
        return payload;
      } catch (error) {
        return null;
      }
    },
  },
};