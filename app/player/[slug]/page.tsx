import { connectDB } from "@/lib/mongodb";

import Post from "@/models/Post";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function PlayerPage(props: Props) {
    const params = await props.params;

    await connectDB();

    const post = await Post.findOne({
        slug: params.slug,
    });

    if (!post) {
        return <div className="p-10">Not found</div>;
    }

    return (
        <html>
            <body
                style={{
                    margin: 0,
                    background: "black",
                    overflow: "hidden",
                }}
            >
                <video
                    controls
                    autoPlay
                    playsInline
                    style={{
                        width: "100%",
                        height: "100vh",
                        objectFit: "contain",
                    }}
                >
                    <source src={post.video} type="video/mp4" />
                </video>
            </body>
        </html>
    );
}
