import { NextResponse } from "next/server";
import { getDashboardData } from "@/services/clinic-service";

export async function GET() {
  return NextResponse.json(getDashboardData());
}
