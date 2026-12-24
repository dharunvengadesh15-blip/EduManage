
import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

// Get attendance
export async function GET() {
  try {
    const records = await prisma.attendance.findMany({
      include: { student: true },
      orderBy: { date: "desc" },
    });
    return NextResponse.json(records);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch attendance" },
      { status: 500 }
    );
  }
}

// Mark attendance
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const record = await prisma.attendance.upsert({
      where: {
        studentId_date: {
          studentId: Number(body.studentId),
          date: new Date(body.date),
        },
      },
      update: { status: body.status },
      create: {
        studentId: Number(body.studentId),
        date: new Date(body.date),
        status: body.status,
      },
    });

    return NextResponse.json(record, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save attendance" },
      { status: 400 }
    );
  }
}
