// Verify coupon
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";

export async function POST(request) {
    try {
        const { userId, has } = getAuth(request);
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        const code = await request.json();
        const coupon = await prisma.coupon.findFirst({
            where: {
                code: code.toUpperCase(),
                expiresAt: {
                    gt: new Date()
                }
            }
        });
        if (!coupon) {
            return NextResponse.json({ error: "Coupon not found or expired" }, { status: 404 });
        }
        if (coupon.forNewUser) {
            const userOrders = await prisma.order.findMany({
                where: {
                    userId
                }
            })
            if (userOrders.length > 0) {
                return NextResponse.json({ error: "Coupon valid for new users" }, { status: 400 });
            }
        }

        if (coupon.forMember) {
            const hasPlusPlan = has({ plan: "plus" });
            if (!hasPlusPlan) {
                return NextResponse.json({ error: "Coupon valid for members only" }, { status: 400 });
            }
        }
        return NextResponse.json({ coupon, message: "Coupon applied successfully" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.code || error.message }, { status: 400 });
    }
}