import { headers } from "next/headers";

import { redirect } from "next/navigation";

import { connectDB } from "@/lib/mongodb";

import Post from "@/models/Post";

import escapeHtml from "@/utils/escapeHtml";

// ========================================
// TYPES
// ========================================
type Props = {
    params: Promise<{
        slug: string;
    }>;
};

// ========================================
// METADATA
// ========================================
export async function generateMetadata(props: Props) {
    const params = await props.params;

    await connectDB();

    const post = await Post.findOne({
        slug: params.slug,
    });

    if (!post) {
        return {};
    }

    const domain = process.env.NEXT_PUBLIC_APP_DOMAIN;

    const safeTitle = escapeHtml(post.title || "Video");

    const safeDescription = escapeHtml(post.description || "Watch video");

    const safeImage = escapeHtml(post.image || "");

    const safeVideo = escapeHtml(post.video || "");

    return {
        title: safeTitle,

        description: safeDescription,

        // ========================================
        // OPEN GRAPH
        // ========================================
        openGraph: {
            type: "video.other",

            title: safeTitle,

            description: safeDescription,

            url: `${domain}/${post.slug}`,

            images: [
                {
                    url: safeImage,
                    width: 1200,
                    height: 630,
                },
            ],

            videos: [
                {
                    url: safeVideo,
                    width: 1280,
                    height: 720,
                    type: "video/mp4",
                },
            ],
        },

        // ========================================
        // TWITTER
        // ========================================
        twitter: {
            card: "player",

            title: safeTitle,

            description: safeDescription,

            images: [safeImage],
        },

        // ========================================
        // CUSTOM META
        // ========================================
        other: {
            // PLAYER
            "twitter:player": `${domain}/player/${post.slug}`,

            "twitter:player:width": "1280",

            "twitter:player:height": "720",

            // VIDEO STREAM
            "twitter:player:stream": safeVideo,

            "twitter:player:stream:content_type": "video/mp4",

            // OPTIONAL
            "twitter:image:alt": safeTitle,
        },
    };
}

// ========================================
// PAGE
// ========================================
export default async function SlugPage(props: Props) {
    const params = await props.params;

    const headersList = await headers();

    const userAgent = headersList.get("user-agent") || "";

    await connectDB();

    const post = await Post.findOne({
        slug: params.slug,
    });
    console.log(post);
    if (!post) {
        return <div className="p-10">Not found</div>;
    }

    const safeDestination = escapeHtml(post.destination);

    // ========================================
    // USER => REDIRECT
    // ========================================
    const isTwitterBot = userAgent.includes("Twitterbot");

    if (!isTwitterBot) {
        redirect(safeDestination);
    }

    // ========================================
    // BOT => SHOW HTML
    // ========================================
    return (
        <html lang="vi">
            <body>
                <div>Twitter Video Card</div>
            </body>
        </html>
    );
}
