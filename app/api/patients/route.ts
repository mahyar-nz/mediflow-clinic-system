import { NextResponse } from "next/server";
import { patients } from "@/lib/demo-data";
import { patientSchema } from "@/lib/validations";

export async function GET() {
  return NextResponse.json({ patients });
}

export async function POST(request: Request) {
  const parsed = patientSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid patient" }, { status: 400 });
  return NextResponse.json({ patient: { id: `P-${Date.now()}`, ...parsed.data } }, { status: 201 });
}
