"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { calculateLevel, LEVEL_THRESHOLDS } from "@/lib/game";

interface ProfileData {
  username: string | null;
  avatar_url: string | null;
}

export default function ProfileScreen({ userId, userXP, completedMissions }: { userId: string; userXP?: number; completedMissions?: number[] }) {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  // Usar datos de props si están disponibles
  const xp = userXP ?? 0;
  const missionsCount = completedMissions?.length ?? 0;

  useEffect(() => {
    if (userId) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const supabase = createClient();
      const { data: profileData, error: profileErr } = await supabase
        .from("profiles")
        .select("username, avatar_url")
        .eq("id", userId)
        .single();

      if (profileErr) {
        console.error("Profile error:", profileErr);
        setLoading(false);
        return;
      }

      setProfile(profileData);
    } catch (e) {
      console.error("Fetch profile exception:", e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center text-gray-300 p-4">Loading profile...</div>;

  const { level, xpForNextLevel } = calculateLevel(xp);
  const baseTotal = LEVEL_THRESHOLDS[level]?.totalXP || 0;
  const progressPercent = Math.max(0, Math.min(100, ((xp - baseTotal) / (xpForNextLevel - baseTotal)) * 100));

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold font-orbitron mb-4 text-center glow">👤 MY PROFILE</h2>

      {/* Avatar + Name */}
      <div className="bg-purple-900/50 rounded-xl border border-purple-500 p-6 text-center">
        {profile?.avatar_url ? (
          <img src={profile.avatar_url} alt="avatar" className="w-20 h-20 rounded-full mx-auto mb-3 border-2 border-purple-400" />
        ) : (
          <div className="w-20 h-20 rounded-full mx-auto mb-3 bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-3xl">
            🎮
          </div>
        )}
        <h3 className="text-xl font-orbitron font-bold text-white">{profile?.username || "Player"}</h3>
      </div>

      {/* Level + XP Bar */}
      <div className="bg-black/30 rounded-xl border border-purple-500/30 p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="font-orbitron font-bold text-purple-300">LEVEL {level}</span>
          <span className="text-xs text-purple-300">{xp} / {xpForNextLevel} XP</span>
        </div>
        <div className="h-4 bg-black/40 rounded-full overflow-hidden border border-purple-500/30">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-purple-900/50 rounded-lg border border-purple-500 p-3 text-center">
          <div className="text-2xl font-bold text-purple-400">{missionsCount}</div>
          <div className="text-xs text-purple-300">Missions</div>
        </div>
        <div className="bg-purple-900/50 rounded-lg border border-purple-500 p-3 text-center">
          <div className="text-2xl font-bold text-purple-400">{xp}</div>
          <div className="text-xs text-purple-300">Total XP</div>
        </div>
      </div>

      {/* Settings Quick Access */}
      <div className="text-center text-xs text-purple-300 mt-6">
        👉 Go to Settings tab for more options
      </div>
    </div>
  );
}
