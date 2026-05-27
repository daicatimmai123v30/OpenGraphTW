import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const { image } = body;

        if (!image) {
            return NextResponse.json(
                {
                    message: "Image required",
                },
                {
                    status: 400,
                },
            );
        }

        const uploaded = await cloudinary.uploader.upload(image, {
            folder: "nextjs-demo",
        });

        return NextResponse.json({
            url: uploaded.secure_url,
            public_id: uploaded.public_id,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                message: "Upload failed",
            },
            {
                status: 500,
            },
        );
    }
}
