import { NextResponse } from "next/server";
import { createAdminSupabase } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const supabase = createAdminSupabase();

    // 1) Obtener perfiles ordenados por XP desc (top 100)
    const { data: profiles, error: profilesErr } = await supabase
      .from("profiles")
      .select("id, username, xp")
      .order("xp", { ascending: false })
      .limit(100);

    if (profilesErr) {
      console.error("Error fetching profiles for ranking:", profilesErr);
      return NextResponse.json({ error: profilesErr.message }, { status: 500 });
    }

    const ids = (profiles || []).map((p: any) => p.id).filter(Boolean);

    // 2) Obtener última completed_at por usuario para esos ids
    let lastMap: Record<string, string | null> = {};
    if (ids.length > 0) {
      const { data: comps, error: compsErr } = await supabase
        .from("completed_missions")
        .select("user_id, completed_at")
        .in("user_id", ids as any[]);

      if (!compsErr && Array.isArray(comps)) {
        comps.forEach((c: any) => {
          const uid = String(c.user_id);
          const ts = c.completed_at as string | null;
          if (!lastMap[uid]) lastMap[uid] = ts;
          else if (ts && lastMap[uid] && new Date(ts) > new Date(lastMap[uid]!)) lastMap[uid] = ts;
        });
      }
    }

    // 3) Construir ranking y ordenar por XP desc, lastCompleted asc
    const ranked = (profiles || [])
      .map((user: any) => ({
        id: user.id,
        username: user.username ?? null,
        xp: user.xp ?? 0,
        lastCompleted: lastMap[String(user.id)] ?? null,
      }))
      .sort((a: any, b: any) => {
        if ((b.xp || 0) !== (a.xp || 0)) return (b.xp || 0) - (a.xp || 0);
        const ta = a.lastCompleted ? new Date(a.lastCompleted).getTime() : Infinity;
        const tb = b.lastCompleted ? new Date(b.lastCompleted).getTime() : Infinity;
        return ta - tb;
      })
      .map((u: any, idx: number) => ({ ...u, rank: idx + 1 }));

    return NextResponse.json(ranked);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
