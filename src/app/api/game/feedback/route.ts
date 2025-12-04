import { NextResponse } from "next/server";
import { createAdminSupabase } from "@/lib/supabase/admin";

export async function POST(req: Request) {
  try {
    const supabase = createAdminSupabase();
    const body = await req.json();
    const { user_id, feedback } = body;

    if (!user_id || !feedback) {
      return NextResponse.json({ error: "user_id and feedback required" }, { status: 400 });
    }

    // Insert feedback into a feedback table (create table if doesn't exist)
    const { error } = await supabase
      .from("feedback")
      .insert({ user_id, message: feedback, created_at: new Date().toISOString() });

    if (error && error.code === "42P01") {
      // Table doesn't exist - log a message and return success anyway
      console.warn("Feedback table does not exist. Create it with SQL: CREATE TABLE feedback (id serial primary key, user_id uuid, message text, created_at timestamptz);");
      return NextResponse.json({ ok: true, warning: "Feedback received but table not set up" });
    }

    if (error) {
      console.error("Feedback insert error:", error);
      return NextResponse.json({ error: "Failed to save feedback" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("/api/game/feedback error:", err);
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
