"use client";

import { useState } from "react";

export default function Upload() {
    const [description, setDescription] = useState("");

    const [altVideo, setAltVideo] = useState("");

    const [destination, setDestination] = useState("");

    const [slug, setSlug] = useState("");

    const [file, setFile] = useState<File | null>(null);

    const [preview, setPreview] = useState("");

    const [loading, setLoading] = useState(false);

    const [resultUrl, setResultUrl] = useState("");

    // =========================
    // HANDLE FILE
    // =========================
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];

        if (!selected) {
            setPreview("");
            return;
        }

        setFile(selected);

        const objectUrl = URL.createObjectURL(selected);

        setPreview(objectUrl);
    };

    // =========================
    // SUBMIT
    // =========================
    const handleSubmit = async () => {
        try {
            if (!file) {
                alert("Please select video");

                return;
            }

            setLoading(true);

            const formData = new FormData();

            formData.append("file", file);

            formData.append("altVideo", altVideo);

            formData.append("description", description);

            formData.append("destination", destination);

            formData.append("slug", slug);

            // =========================
            // API
            // =========================
            const response = await fetch("/api/upload-video", {
                method: "POST",

                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Upload failed");
            }

            setResultUrl(data.url);

            alert("Upload success");
        } catch (error) {
            console.error(error);

            alert("Upload failed");
        } finally {
            setLoading(false);
        }
    };

    // =========================
    // COPY
    // =========================
    const handleCopy = async () => {
        if (!resultUrl) {
            return;
        }

        await navigator.clipboard.writeText(resultUrl);

        alert("Copied");
    };

    return (
        <div className="mx-auto max-w-2xl space-y-5 rounded-2xl border p-6">
            <h1 className="text-3xl font-bold">Upload Twitter Video Card</h1>

            {/* TITLE */}
            <div className="space-y-2">
                <label className="font-medium">Alt Video</label>

                <input
                    type="text"
                    placeholder="alt "
                    value={altVideo}
                    onChange={(e) => setAltVideo(e.target.value)}
                    className="w-full rounded-xl border p-3"
                />
            </div>

            {/* DESCRIPTION */}
            <div className="space-y-2">
                <label className="font-medium">Description</label>

                <input
                    placeholder="Video description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border p-3"
                />
            </div>

            {/* DESTINATION */}
            <div className="space-y-2">
                <label className="font-medium">Destination URL</label>

                <input
                    type="text"
                    placeholder="https://google.com"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-xl border p-3"
                />
            </div>

            {/* SLUG */}
            <div className="space-y-2">
                <label className="font-medium">slug</label>
                F
                <input
                    type="text"
                    placeholder="slug123"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full rounded-xl border p-3"
                />
            </div>

            {/* FILE */}
            <div className="space-y-2">
                <label className="font-medium">Video File</label>

                <input type="file" accept="video/mp4,video/webm" onChange={handleFileChange} />
            </div>

            {/* PREVIEW */}
            {preview && (
                <div className="space-y-2">
                    <label className="font-medium">Preview</label>

                    <video src={preview} controls className="w-full rounded-2xl" />
                </div>
            )}

            {/* BUTTON */}
            <button
                onClick={handleSubmit}
                disabled={loading}
                className="rounded-2xl bg-black px-6 py-3 text-white disabled:opacity-50"
            >
                {loading ? "Uploading..." : "Upload Video"}
            </button>

            {/* RESULT */}
            {resultUrl && (
                <div className="space-y-3 rounded-2xl border bg-gray-50 p-4">
                    <div className="font-semibold">Twitter Card URL</div>

                    <div className="break-all rounded-xl bg-white p-3 text-sm">{resultUrl}</div>

                    <div className="flex gap-3">
                        <button onClick={handleCopy} className="rounded-xl border px-4 py-2">
                            Copy URL
                        </button>

                        <a href={resultUrl} target="_blank" className="rounded-xl bg-black px-4 py-2 text-white">
                            Open
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
}
