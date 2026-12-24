
import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

// Get examinations
export async function GET() {
  try {
    const exams = await prisma.exam.findMany({
      orderBy: { date: "asc" },
    });
    return NextResponse.json(exams);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch exams" },
      { status: 500 }
    );
  }
}

// Add examination
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const exam = await prisma.exam.create({
      data: {
        name: body.name,
        subject: body.subject,
        date: new Date(body.date),
      },
    });

    return NextResponse.json(exam, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to add exam" },
      { status: 400 }
    );
  }
}
