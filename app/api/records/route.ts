
import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

// Get academic records
export async function GET() {
  try {
    const records = await prisma.academicRecord.findMany({
      include: { student: true },
    });
    return NextResponse.json(records);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch records" },
      { status: 500 }
    );
  }
}

// Add academic record
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const record = await prisma.academicRecord.create({
      data: {
        subject: body.subject,
        grade: body.grade,
        semester: Number(body.semester),
        studentId: Number(body.studentId),
      },
    });

    return NextResponse.json(record, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to add record" },
      { status: 400 }
    );
  }
}
