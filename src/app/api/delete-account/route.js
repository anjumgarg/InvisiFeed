import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";

export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const owner = await prisma.owner.findUnique({ where: { email: session.user.email } });
    if (!owner) {
      return NextResponse.json(
        { success: false, message: "Owner not found" },
        { status: 404 }
      );
    }

    const deletedAccount = await prisma.deletedAccount.create({
      data: {
        email: owner.email,
        deletionDate: new Date(),
      },
    });

    if (!deletedAccount) {
      return NextResponse.json(
        { success: false, message: "Failed to delete account" },
        { status: 500 }
      );
    }

    await prisma.owner.delete({ where: { id: owner.id } });
    await prisma.invoice.deleteMany({ where: { ownerId: owner.id } });
    await prisma.feedback.deleteMany({ where: { givenToId: owner.id } });

    return NextResponse.json(
      { success: true, message: "Account deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
