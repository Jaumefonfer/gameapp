import { NextResponse } from "next/server";
import { createAdminSupabase } from "@/lib/supabase/admin";

export async function POST(req: Request) {
  try {
    const supabase = createAdminSupabase();
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const userId = formData.get("userId") as string;
    const missionId = formData.get("missionId") as string;

    if (!file || !userId || !missionId) {
      return NextResponse.json({ error: "file, userId, missionId required" }, { status: 400 });
    }

    const buffer = await file.arrayBuffer();
    const path = `${userId}/${missionId}-${Date.now()}-${file.name}`;

    // Upload using admin/service role (bypasses RLS)
    const { data, error: uploadErr } = await supabase.storage
      .from("mission-proofs")
      .upload(path, buffer, { contentType: file.type });

    if (uploadErr) {
      console.error("Storage upload error:", uploadErr);
      return NextResponse.json({ error: "Upload failed: " + uploadErr.message }, { status: 500 });
    }

    // Get public URL
    const { data: urlData } = supabase.storage.from("mission-proofs").getPublicUrl(path);
    const publicUrl = (urlData as any)?.publicUrl || null;

    return NextResponse.json({ ok: true, url: publicUrl, path });
  } catch (err: any) {
    console.error("/api/game/upload error:", err);
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
