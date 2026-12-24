
import { prisma } from "../../../lib/prisma";
import { NextResponse } from "next/server";

// UPDATE student
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const student = await prisma.student.update({
      where: { id: Number(id) },
      data: {
        name: body.name,
        email: body.email,
        department: body.department,
        year: body.year,
      },
    });

    return NextResponse.json(student);
  } catch (error) {
    console.error("UPDATE student error:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Update failed",
      },
      { status: 500 }
    );
  }
}

// DELETE student
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    await prisma.student.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error("DELETE student error:", error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Delete failed",
      },
      { status: 500 }
    );
  }
}
