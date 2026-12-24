
import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

// Get teachers
export async function GET() {
  try {
    const teachers = await prisma.teacher.findMany();
    return NextResponse.json(teachers);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch teachers" },
      { status: 500 }
    );
  }
}

// Add teacher
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const teacher = await prisma.teacher.create({
      data: {
        name: body.name,
        email: body.email,
        subject: body.subject,
      },
    });

    return NextResponse.json(teacher, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to add teacher" },
      { status: 400 }
    );
  }
}
