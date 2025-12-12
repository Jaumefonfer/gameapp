"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

// --- 1. DEFINIMOS LA LÓGICA DE NIVELES AQUÍ ---
const LEVEL_THRESHOLDS = [
  { level: 0, xpNeeded: 0, totalXP: 0 },
  { level: 1, xpNeeded: 500, totalXP: 500 },
  { level: 2, xpNeeded: 1000, totalXP: 1500 },
  { level: 3, xpNeeded: 1500, totalXP: 3000 },
  { level: 4, xpNeeded: 2000, totalXP: 5000 }
];

// Función para calcular nivel basado en XP (la misma que en Dashboard)
function calculateLevel(xp: number) {
  let currentLevel = 0;
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i].totalXP) {
      currentLevel = LEVEL_THRESHOLDS[i].level;
      break;
    }
  }
  return currentLevel;
}

interface RankingUser {
  id: string;
  username: string | null;
  xp: number;
  level: number;
  rank: number;
  lastCompleted?: string | null;
}

export default function RankingScreen({ currentUserId, userXP, completedMissions }: { currentUserId: string; userXP?: number; completedMissions?: number[] }) {
  const [ranking, setRanking] = useState<RankingUser[]>([]);
  const [loading, setLoading] = useState(true);

  // Datos locales del usuario actual
  const currentUserXP = userXP ?? 0;
  // Calculamos también el nivel del usuario actual al vuelo
  const currentUserLevel = calculateLevel(currentUserXP);

  useEffect(() => {
    fetchRanking();

    const supabase = createClient();
    const subscription = supabase
      .channel("profiles-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "profiles" }, () => {
        fetchRanking();
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchRanking = async () => {
    try {
      // Use server-side computed ranking to reduce client work and optimize DB usage
      const res = await fetch("/api/game/ranking");
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        console.error("Error fetching ranking endpoint:", err);
        setRanking([]);
        return;
      }
      const json = await res.json();
      // Map server result to include calculated level
      const mapped = (json || []).map((u: any) => ({
        id: u.id,
        username: u.username ?? null,
        xp: u.xp ?? 0,
        lastCompleted: u.lastCompleted ?? null,
        level: calculateLevel(u.xp ?? 0),
        rank: u.rank ?? 0,
      }));
      setRanking(mapped);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const currentUserRank = ranking.find((u) => u.id === currentUserId);
  const topRanking = ranking.slice(0, 10);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold font-orbitron mb-4 text-center glow">🏆 RANKING</h2>

      {loading ? (
        <div className="text-center text-gray-300">Loading ranking...</div>
      ) : (
        <>
          {/* Top 10 */}
          <div className="bg-purple-900/50 rounded-xl border border-purple-500 p-4 mb-4">
            <h3 className="text-sm font-bold text-purple-300 mb-3">TOP 10</h3>
            <div className="space-y-2">
              {topRanking.length > 0 ? topRanking.map((user) => (
                <div
                  key={user.id}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    user.id === currentUserId
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 border border-yellow-400"
                      : "bg-black/30 border border-purple-500/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg w-6 text-right">{user.rank}.</span>
                    <span className={`font-orbitron ${user.id === currentUserId ? "text-yellow-300" : "text-white"}`}>
                      {user.username || `User ${user.id.slice(0, 8)}`}
                    </span>
                  </div>
                  <div className="text-right">
                    {/* Aquí usamos el nivel calculado dinámicamente */}
                    <span className="block font-bold text-purple-300 text-sm">Lvl {user.level}</span>
                    <span className="block text-xs text-purple-400">{user.xp} XP</span>
                  </div>
                </div>
              )) : (
                // Estado vacío o carga inicial fallida (fallback visual)
                <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 border border-yellow-400">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg text-yellow-300">1.</span>
                    <span className="font-orbitron text-yellow-300">You</span>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-yellow-300 text-sm">Lvl {currentUserLevel}</span>
                    <span className="block text-xs text-yellow-400">{currentUserXP} XP</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Current user position if not in top 10 */}
          {currentUserRank && currentUserRank.rank > 10 && (
            <div className="bg-yellow-900/30 border border-yellow-500 rounded-xl p-4">
              <h3 className="text-sm font-bold text-yellow-300 mb-3">YOUR POSITION</h3>
              <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 border border-yellow-400">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-lg w-6 text-right text-yellow-300">{currentUserRank.rank}.</span>
                  <span className="font-orbitron text-yellow-300">{currentUserRank.username || `User ${currentUserRank.id.slice(0, 8)}`}</span>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-yellow-300 text-sm">Lvl {currentUserRank.level}</span>
                  <span className="block text-xs text-yellow-400">{currentUserRank.xp} XP</span>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}