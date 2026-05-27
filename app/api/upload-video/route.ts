import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";

// =========================
// SLUGIFY
// =========================
function slugify(text: string) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
}

// =========================
// POST
// =========================
export async function POST(req: NextRequest) {
    try {
        await connectDB();

        // =========================
        // GET FORM DATA
        // =========================
        const formData = await req.formData();

        const file = formData.get("file") as File;

        const altVideo = (formData.get("altVideo") as string) || "";

        const description = (formData.get("description") as string) || "";

        const destination = (formData.get("destination") as string) || "";

        const slug = (formData.get("slug") as string) || "";

        // =========================
        // VALIDATE
        // =========================
        if (!file) {
            return NextResponse.json(
                {
                    message: "Video required",
                },
                {
                    status: 400,
                },
            );
        }

        if (!destination) {
            return NextResponse.json(
                {
                    message: "Destination required",
                },
                {
                    status: 400,
                },
            );
        }

        // =========================
        // BUFFER
        // =========================
        const bytes = await file.arrayBuffer();

        const buffer = Buffer.from(bytes);

        const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;

        // =========================
        // UPLOAD VIDEO
        // =========================
        const uploaded = await cloudinary.uploader.upload(base64, {
            resource_type: "video",

            folder: "twitter-video-cards",
        });

        // =========================
        // THUMBNAIL
        // =========================
        const thumbnail = cloudinary.url(uploaded.public_id, {
            resource_type: "video",

            format: "jpg",

            transformation: [
                {
                    width: 1200,
                    height: 630,
                    crop: "fill",
                },
            ],
        });

        // =========================
        // SAVE DB
        // =========================
        const post = await Post.create({
            altVideo,

            description,

            destination,

            slug,

            video: uploaded.secure_url,

            image: thumbnail,
        });

        // =========================
        // DOMAIN
        // =========================
        const domain = process.env.NEXT_PUBLIC_APP_DOMAIN;

        // =========================
        // RESPONSE
        // =========================
        return NextResponse.json({
            success: true,

            post,

            slug,

            url: `${domain}/${slug}`,

            video: uploaded.secure_url,

            thumbnail,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,

                message: "Upload failed",
            },
            {
                status: 500,
            },
        );
    }
}
