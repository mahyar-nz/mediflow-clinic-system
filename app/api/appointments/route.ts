import { NextResponse } from "next/server";
import { appointments } from "@/lib/demo-data";
import { appointmentSchema } from "@/lib/validations";

export async function GET() {
  return NextResponse.json({ appointments });
}

export async function POST(request: Request) {
  const parsed = appointmentSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid appointment" }, { status: 400 });
  return NextResponse.json({ appointment: { id: `A-${Date.now()}`, ...parsed.data } }, { status: 201 });
}
