
import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

// GET: Fetch all students
export async function GET() {
  try {
    const students = await prisma.student.findMany({
      orderBy: { id: "desc" },
    });

    return NextResponse.json(students);
  } catch (error) {
    console.error("GET students error:", error);
    return NextResponse.json(
      { error: "Failed to fetch students" },
      { status: 500 }
    );
  }
}

// POST: Add a new student
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, department, year } = body;

    if (!name || !email || !department || !year) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const student = await prisma.student.create({
      data: { name, email, department, year },
    });

    return NextResponse.json(student, { status: 201 });
  } catch (error) {
    console.error("POST student error:", error);
    return NextResponse.json(
      { error: "Failed to create student. Check whether the email already exists." },
      { status: 500 }
    );
  }
}
