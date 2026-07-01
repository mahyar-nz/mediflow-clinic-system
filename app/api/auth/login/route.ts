import { NextResponse } from "next/server";
import { AUTH_COOKIE, signToken, verifyPassword } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { demoUsers } from "@/lib/demo-data";
import { loginSchema } from "@/lib/validations";
import { User } from "@/models/User";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: "Invalid credentials format" }, { status: 400 });

  const { email, password } = parsed.data;
  let user = demoUsers.find((item) => item.email === email && item.password === password);

  if (!user) {
    try {
      await connectDB();
      const dbUser = await User.findOne({ email });
      if (dbUser && (await verifyPassword(password, dbUser.password))) {
        user = {
          id: String(dbUser._id),
          name: dbUser.name,
          email: dbUser.email,
          password: "",
          role: dbUser.role
        };
      }
    } catch {
      return NextResponse.json({ message: "Demo login is available. Configure MongoDB for registered users." }, { status: 401 });
    }
  }

  if (!user) return NextResponse.json({ message: "Email or password is incorrect" }, { status: 401 });

  const token = signToken({ id: user.id, name: user.name, email: user.email, role: user.role });
  const response = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  response.cookies.set(AUTH_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/"
  });
  return response;
}
