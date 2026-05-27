import mongoose, { Schema, models, model } from "mongoose";

const PostSchema = new Schema(
    {
        altVideo: { type: String },
        video: { type: String, required: true }, // video mp4 hiển thị
        destination: { type: String, required: true }, // link đích khi click
        description: { type: String },
        slug: { type: String, required: true }, // slug để tạo đường dẫn
        // userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    },
    { timestamps: true },
);

const Post = models.Post || model("Post", PostSchema);

export default Post;
