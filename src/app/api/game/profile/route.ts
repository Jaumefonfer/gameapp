import { NextResponse } from "next/server";
import { createAdminSupabase } from "@/lib/supabase/admin";

export async function PUT(req: Request) {
  try {
    const supabase = createAdminSupabase();
    const body = await req.json();
    const { user_id, language = "en", notifications_enabled = true, username = null } = body;

    if (!user_id) {
      return NextResponse.json({ error: "user_id required" }, { status: 400 });
    }

    const { error } = await supabase
      .from("profiles")
      .update({ language, notifications_enabled, username })
      .eq("id", user_id);

    if (error) {
      console.error("Profile update error:", error);
      return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("/api/game/profile error:", err);
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
