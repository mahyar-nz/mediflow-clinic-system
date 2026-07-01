import { NextResponse } from "next/server";
import { AUTH_COOKIE, hashPassword, signToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { registerSchema } from "@/lib/validations";
import { User } from "@/models/User";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid form data" }, { status: 400 });

  try {
    await connectDB();
    const exists = await User.findOne({ email: parsed.data.email });
    if (exists) return NextResponse.json({ message: "An account already exists for this email" }, { status: 409 });

    const password = await hashPassword(parsed.data.password);
    const created = await User.create({ ...parsed.data, password });
    const user = { id: String(created._id), name: created.name, email: created.email, role: created.role };
    const response = NextResponse.json({ user }, { status: 201 });
    response.cookies.set(AUTH_COOKIE, signToken(user), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/"
    });
    return response;
  } catch {
    return NextResponse.json({ message: "MongoDB is required to register new accounts" }, { status: 503 });
  }
}
