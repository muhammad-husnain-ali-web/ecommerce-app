import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { requireAdmin } from "@/lib/verifyRole";
import cloudinary from "@/lib/cloudinary";

export async function POST(req) {
    try {


        const auth = await requireAdmin();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }

        const formData = await req.formData();
        const files = formData.getAll("images");

        if (!files || files.length !== 1) {
            return NextResponse.json(
                { success: false, message: "Image Should be 1" },
                { status: 200 }
            );
        }

        // Upload folder
        const uploadDir = path.join(process.cwd(), "public/uploads/banners");

        // Ensure directory exists
        await fs.mkdir(uploadDir, { recursive: true });

        const savedPaths = [];
        for (const file of files) {
            const bytes = Buffer.from(await file.arrayBuffer());
            const filename = `${Date.now()}-${file.name}`;
            const filepath = path.join(uploadDir, filename);

            await fs.writeFile(filepath, bytes);

            const result = await cloudinary.uploader.upload(filepath, {
                folder: "ecommerce_uploads_banners", // optional folder in Cloudinary
            });

            savedPaths.push(result.secure_url);
            await fs.unlink(filepath);
        }

        return NextResponse.json({ success: true, images: savedPaths });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
