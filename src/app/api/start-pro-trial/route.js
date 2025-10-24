import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { authOptions } from "../auth/[...nextauth]/options";
import { getServerSession } from "next-auth";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  const user = await prisma.owner.findUnique({ where: { id: session.user.id } });

  if (!user) {
    return NextResponse.json(
      { success: false, message: "User not found" },
      { status: 404 }
    );
  }

  if (user.planName === "pro-trial") {
    return NextResponse.json(
      { success: false, message: "User already has a Pro trial" },
      { status: 400 }
    );
  }

  await prisma.owner.update({
    where: { id: session.user.id },
    data: {
      planName: "pro-trial",
      planStartDate: new Date(),
      planEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      proTrialUsed: true,
    },
  });

  return NextResponse.json(
    {
      success: true,
      message: "Pro trial started successfully",
    },
    { status: 200 }
  );
}
