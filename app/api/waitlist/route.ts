import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }
    await prisma.waitlistEntry.create({ data: { email: email.toLowerCase().trim() } });
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const code = (err as { code?: string }).code;
    if (code === "P2002") {
      return NextResponse.json({ success: true }); // already on list
    }
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
