import { NextResponse } from "next/server";
import { CONTENT_ROLES, getCurrentUser, hasRole } from "@/lib/auth";
import { saveUploadedFile } from "@/lib/uploads";

const MAX_BYTES = 25 * 1024 * 1024; // 25 MB

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, CONTENT_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const form = await req.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") || "general");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File exceeds 25 MB upload limit" },
        { status: 400 },
      );
    }

    const saved = await saveUploadedFile(file, folder);
    return NextResponse.json({ ok: true, ...saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 400 },
    );
  }
}
