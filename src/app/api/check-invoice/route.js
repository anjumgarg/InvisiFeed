import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const URLParams = req.nextUrl.searchParams;

    const username = URLParams.get("username");
    const invoiceNumber = URLParams.get("invoiceNumber");
    const couponCode = URLParams.get("couponCode");

    if (!username || !invoiceNumber) {
      return NextResponse.json(
        { success: false, message: "Missing required parameters" },
        { status: 400 }
      );
    }

    const owner = await prisma.owner.findUnique({ where: { username } });

    if (!owner) {
      return NextResponse.json(
        { success: false, message: "Invoice Provider not found" },
        { status: 404 }
      );
    }

    // Find invoice entry
    const whereClause = {
      invoiceId: invoiceNumber,
      ownerId: owner.id,
    };

    // Add coupon code to query if provided
    if (couponCode) {
      whereClause.couponCode = couponCode;
    }

    let invoice = await prisma.invoice.findFirst({
      where: whereClause,
    });

    if (!invoice) {
      return NextResponse.json(
        { success: false, message: "Invoice not found" },
        { status: 404 }
      );
    }

    if (invoice && invoice.isFeedbackSubmitted) {
      return NextResponse.json(
        { success: false, message: "Feedback already submitted" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Invoice Number and Username verified",
        owner,
        invoice,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in check-invoice route:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
