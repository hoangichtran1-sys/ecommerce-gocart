// add new rating
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";

export async function POST(request) {
    try {
        const { userId } = getAuth(request);
        if (!userId) {
            return NextResponse.json({ error: "not authorized" }, { status: 401 });
        }
        const { orderId, productId, rating, review } = await request.json();
        if (!productId || !rating || !review || !orderId) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }
        const order = await prisma.order.findUnique({
            where: {
                id: orderId,
                userId
            }
        })
        if (!order) {
            return NextResponse.json({ error: "Order not found" }, { status: 404 });
        }
        const isAlreadyRated = await prisma.rating.findFirst({
            where: {
                productId,
                orderId
            }
        })
        if (isAlreadyRated) {
            return NextResponse.json({ error: "You have already rated this product" }, { status: 400 });
        }
        const newRating = await prisma.rating.create({
            data: {
                userId,
                productId,
                rating,
                review,
                orderId
            }
        });
        return NextResponse.json({ rating: newRating, message: "Rating added successfully" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.code || error.message }, { status: 400 });
    }
}

// get all rating for user
export async function GET(request) {
    try {
        const { userId } = getAuth(request);
        if (!userId) {
            return NextResponse.json({ error: "not authorized" }, { status: 401 }); 
        }
        const ratings = await prisma.rating.findMany({
            where: {
                userId
            }
        });
        return NextResponse.json({ ratings });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.code || error.message }, { status: 400 });
    }
}
