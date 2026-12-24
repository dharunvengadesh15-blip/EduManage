
import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

// Get fees
export async function GET() {
  try {
    const fees = await prisma.fee.findMany({
      include: { student: true },
    });
    return NextResponse.json(fees);
  } catch {
    return NextResponse.json({ error: "Failed to fetch fees" }, { status: 500 });
  }
}

// Add fee
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const fee = await prisma.fee.create({
      data: {
        amount: Number(body.amount),
        status: body.status || "Pending",
        studentId: Number(body.studentId),
      },
    });

    return NextResponse.json(fee, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to add fee" }, { status: 400 });
  }
}
