import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";

export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions);
    const username = session?.user?.username;
    const { invoiceId } = await req.json();

    if (!username || !invoiceId) {
      return NextResponse.json(
        { success: false, message: "Username and invoiceId are required" },
        { status: 400 }
      );
    }

    const owner = await prisma.owner.findUnique({ where: { username } });
    if (!owner) {
      return NextResponse.json(
        { success: false, message: "Owner not found" },
        { status: 404 }
      );
    }

    // Find the invoice and update its coupon status
    const invoice = await prisma.invoice.findFirst({
      where: {
        invoiceId: invoiceId,
        ownerId: owner.id,
      },
    });
    if (!invoice || !invoice.couponCode) {
      return NextResponse.json(
        { success: false, message: "Invoice or coupon not found" },
        { status: 404 }
      );
    }

    await prisma.invoice.update({
      where: { id: invoice.id },
      data: { isCouponUsed: true },
    });

    return NextResponse.json(
      { success: true, message: "Coupon marked as used successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating coupon status:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
