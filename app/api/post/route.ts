import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const body = await req.json();

        const post = await Post.create(body);

        return NextResponse.json(post);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                message: "Create failed",
            },
            {
                status: 500,
            },
        );
    }
}

export async function GET() {
    try {
        await connectDB();

        const posts = await Post.find().sort({
            createdAt: -1,
        });

        return NextResponse.json(posts);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                message: "Fetch failed",
            },
            {
                status: 500,
            },
        );
    }
}
