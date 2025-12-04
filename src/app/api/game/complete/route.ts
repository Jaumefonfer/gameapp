import { NextResponse } from "next/server";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { calculateLevel } from "@/lib/game";

export async function POST(req: Request) {
  try {
    const supabase = createAdminSupabase();
    const body = await req.json();
    const { user_id, mission_id, event_id = "gamergy2025", proof_url = null, proof_text = null, reward = 0 } = body;

    if (!user_id || !mission_id) {
      return NextResponse.json({ error: "user_id and mission_id required" }, { status: 400 });
    }

    // Check already completed
    const { data: existing, error: existingErr } = await supabase
      .from("completed_missions")
      .select("id")
      .match({ user_id, mission_id, event_id })
      .limit(1);

    if (existingErr) {
      console.error(existingErr);
      return NextResponse.json({ error: "DB error" }, { status: 500 });
    }

    if (existing && (existing as any).length > 0) {
      return NextResponse.json({ error: "Mission already completed" }, { status: 409 });
    }

    // First: Fetch profile current XP (or create if missing)
    let currentXp = 0;
    const { data: profile, error: profileErr } = await supabase
      .from("profiles")
      .select("xp")
      .eq("id", user_id)
      .single();

    if (!profileErr || profileErr.code === "PGRST116") {
      // Profile doesn't exist, create it with xp=0
      if (!profile) {
        const { error: createErr } = await supabase
          .from("profiles")
          .insert({ id: user_id, xp: 0, level: 0 });
        if (createErr) {
          console.error("Failed to create profile:", createErr);
          return NextResponse.json({ error: "Failed to create profile" }, { status: 500 });
        }
        currentXp = 0;
      } else {
        currentXp = (profile as any).xp || 0;
      }
    } else if (profileErr) {
      console.error(profileErr);
      return NextResponse.json({ error: "DB error fetching profile" }, { status: 500 });
    } else {
      currentXp = (profile as any).xp || 0;
    }

    // Calculate new XP and level
    const gained = Number(reward || 0);
    const newTotalXp = currentXp + gained;
    const { level: newLevel } = calculateLevel(newTotalXp);

    // Insert completed_missions record (now profile exists, FK is satisfied)
    const { error: insertErr } = await supabase
      .from("completed_missions")
      .insert({ user_id, mission_id, event_id, proof_text, proof_url });

    if (insertErr) {
      console.error("Insert completed_mission error:", insertErr);
      return NextResponse.json({ error: "Insert failed" }, { status: 500 });
    }

    // Update profile xp and level
    const { error: upsertErr } = await supabase.from("profiles").upsert({ id: user_id, xp: newTotalXp, level: newLevel });
    if (upsertErr) {
      console.error(upsertErr);
      return NextResponse.json({ error: "Failed updating profile" }, { status: 500 });
    }

    return NextResponse.json({ ok: true, xp: newTotalXp, level: newLevel });
  } catch (err: any) {
    console.error("/api/game/complete error:", err);
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
