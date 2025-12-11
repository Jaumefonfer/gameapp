"use client";
import { useState, useEffect } from "react";
import { createClient as createSupabaseClient } from "@/lib/supabase/client";
import RankingScreen from "./RankingScreen";
import ProfileScreen from "./ProfileScreen";
import SettingsScreen from "./SettingsScreen";

// Accessible trash icon
function TrashIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 7h12M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M10 11v6m4-6v6M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12" />
    </svg>
  );
}

// --- DATOS HARCODED (Puedes mover a @/data/missions.ts más tarde) ---

const MISSIONS = [
  { id: 1, name: "DJ MASTER", goal: "Write the names of 3 songs you want to hear tonight.", reward: 50, type: "text", unlockTime: null },
  { id: 2, name: "EASTER EGG", goal: "Find the hidden code and enter it in the app.", correctCode: "need support for one more shot", reward: 50, type: "code", unlockTime: null },
  { id: 3, name: "RED BULL PHOTOCALL", goal: "Take a photo at the official photocall and upload it.", reward: 200, type: "photo", unlockTime: null },
  { id: 4, name: "FIND YOUR DUO", goal: "Find the person with the same card and upload a photo together.", reward: 100, type: "photo", unlockTime: null },
  { id: 5, name: "TRIVIA", goal: "Who won the League of Legends Worlds this year?", reward: 50, type: "text", unlockTime: null },
  { id: 6, name: "THE SHOW", goal: "Take a video of the artist singing live and upload it to Instagram mentioning @keybladerap and @duesagencia, then upload a screenshot here.", reward: 300, type: "photo", unlockTime: "02:15" },
  { id: 7, name: "MVP", goal: "Take a photo showing at least three stamps you’ve collected for ordering drinks at the bar and upload it here.", reward: 100, type: "photo", unlockTime: null },
  { id: 8, name: "COMING SOON", goal: "What would you like to see at the next Afterparty? And rate our application with stars.", reward: 150, type: "text", unlockTime: null },
  { id: 9, name: "GG, EZ CLAP", goal: "Take a photo showing at least five stamps you’ve collected for ordering drinks at the bar and upload it here.", reward: 250, type: "photo", unlockTime: null },
  { id: 10, name: "FINAL BOSS", goal: "Upload a video to social media summarizing your night and mention Gamergy (@gamergy on X or @gamergy_es on Instagram) and Dües (@duesagency on X or @dues.agency on Instagram), include the hashtag #AfterpartyGamergy2025, and then upload a screenshot here.", reward: 350, type: "video", unlockTime: "03:30" }
];

const LEVEL_THRESHOLDS = [
  { level: 0, xpNeeded: 0, totalXP: 0 },
  { level: 1, xpNeeded: 500, totalXP: 500 },
  { level: 2, xpNeeded: 1000, totalXP: 1500 },
  { level: 3, xpNeeded: 1500, totalXP: 3000 },
  { level: 4, xpNeeded: 2000, totalXP: 5000 }
];

function calculateLevel(xp: number) {
  let currentLevel = 0;
  let xpForNextLevel = 500;
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i].totalXP) {
      currentLevel = LEVEL_THRESHOLDS[i].level;
      xpForNextLevel = LEVEL_THRESHOLDS[i + 1] ? LEVEL_THRESHOLDS[i + 1].totalXP : LEVEL_THRESHOLDS[i].totalXP + 2500;
      break;
    }
  }
  return { level: currentLevel, xpForNextLevel };
}

export default function GameDashboard({ user }: { user: any }) {
  const [currentScreen, setCurrentScreen] = useState("home");
  const [selectedMission, setSelectedMission] = useState<number | null>(null);
  const [userXP, setUserXP] = useState<number>(0);
  const [completedMissions, setCompletedMissions] = useState<number[]>([]);
  const [missionData, setMissionData] = useState<Record<number, any>>({});

  // Helper to build per-user storage keys
  const storageKey = (key: string) => {
    const uid = user?.id ?? "guest";
    return `${key}_${uid}`;
  };

  // Load per-user data from localStorage when user changes (or on mount)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const uid = user?.id ?? "guest";
    try {
      const xpRaw = localStorage.getItem(`gameXP_${uid}`);
      const savedXP = xpRaw ? parseInt(xpRaw) : 0;
      setUserXP(savedXP);

      const completedRaw = localStorage.getItem(`completedMissions_${uid}`);
      setCompletedMissions(completedRaw ? JSON.parse(completedRaw) : []);

      const missionDataRaw = localStorage.getItem(`missionData_${uid}`);
      setMissionData(missionDataRaw ? JSON.parse(missionDataRaw) : {});
    } catch (e) {
      console.error("Error loading user data from localStorage", e);
    }
  }, [user?.id]);

  // Calcula nivel y progreso
  const { level, xpForNextLevel } = calculateLevel(userXP);
  const baseTotal = LEVEL_THRESHOLDS[level]?.totalXP || 0;
  const progressPercent = Math.max(0, Math.min(100, ((userXP - baseTotal) / (xpForNextLevel - baseTotal)) * 100));

  // Check de unlock por hora (formato HH:MM)
  const isMissionUnlocked = (mission: any) => {
    if (!mission.unlockTime) return true;
    // Obtiene hora local actual en formato HH:MM
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const current = `${hh}:${mm}`;
    return current >= mission.unlockTime;
  };

  const handleMissionComplete = async (missionId: number, data: any) => {
    const mission = MISSIONS.find((m) => m.id === missionId);
    if (!mission) return;
    if (completedMissions.includes(missionId)) return;

    try {
      const payload = {
        user_id: user?.id,
        mission_id: missionId,
        event_id: "gamergy2025",
        proof_url: data.proof_url ?? data.proof_filename ?? null,
        proof_text: data.proof_text ?? null,
        reward: mission.reward,
      };

      const res = await fetch("/api/game/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert("Error saving mission: " + (err?.error || res.statusText));
        return;
      }

      const json = await res.json();

      // Determine authoritative XP: prefer server value, otherwise try to read profile
      let newXP: number;
      if (typeof json?.xp === "number") {
        newXP = json.xp;
      } else {
        try {
          const supabase = createSupabaseClient();
          const { data: profileData } = await supabase.from("profiles").select("xp").eq("id", user.id).single();
          newXP = (profileData as any)?.xp ?? (userXP + mission.reward);
        } catch (e) {
          newXP = userXP + mission.reward;
        }
      }
      const newCompleted = [...completedMissions, missionId];
      const newMissionData = { ...missionData, [missionId]: data };

      // Guardar en localStorage (por usuario)
      try {
        localStorage.setItem(storageKey("gameXP"), newXP.toString());
        localStorage.setItem(storageKey("completedMissions"), JSON.stringify(newCompleted));
        localStorage.setItem(storageKey("missionData"), JSON.stringify(newMissionData));
      } catch (e) {
        console.error("Error saving mission completion to localStorage", e);
      }

      // Actualizar estado
      setUserXP(newXP);
      setCompletedMissions(newCompleted);
      setMissionData(newMissionData);
      setSelectedMission(null);
    } catch (e) {
      console.error(e);
      alert("Network error while saving mission");
    }
  };

  // Eliminar una misión completada: "como si no la hubiera hecho"
  const handleDeleteMission = async (missionId: number) => {
    const mission = MISSIONS.find((m) => m.id === missionId);
    if (!mission) return;
    if (!completedMissions.includes(missionId)) return;

    if (!confirm("¿Eliminar esta misión? Se borrarán la prueba y la XP asociada.")) return;

    // Optimistic update: actualizar localmente primero
    const newCompleted = completedMissions.filter((id) => id !== missionId);
    const newMissionData = { ...missionData };
    if (newMissionData[missionId]) delete newMissionData[missionId];

    // Restar la XP asociada a la misión
    const newXP = Math.max(0, userXP - (mission.reward || 0));

    // Try to notify server and prefer its XP result if available
    try {
      if (user?.id) {
        const res = await fetch("/api/game/complete", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: user.id, mission_id: missionId, reward: mission.reward }),
        });
        if (res.ok) {
          const j = await res.json().catch(() => ({}));
          if (typeof j?.xp === "number") {
            // use server authoritative value
            try { localStorage.setItem(storageKey("gameXP"), String(j.xp)); } catch (e) {}
            setUserXP(j.xp);
          } else {
            setUserXP(newXP);
          }
        } else {
          // fallback to local calculation
          setUserXP(newXP);
        }
      } else {
        setUserXP(newXP);
      }
    } catch (e) {
      console.warn("Error calling delete API:", e);
      setUserXP(newXP);
    }

    // Guardar en localStorage (por usuario) para completed/missionData y xp
    try {
      localStorage.setItem(storageKey("completedMissions"), JSON.stringify(newCompleted));
      localStorage.setItem(storageKey("missionData"), JSON.stringify(newMissionData));
    } catch (e) {
      console.error("Error saving deletion to localStorage", e);
    }

    // Actualizar estados
    setCompletedMissions(newCompleted);
    setMissionData(newMissionData);
    setSelectedMission(null);
  };

  // Mock load: si quieres cargar desde Supabase, reemplaza useEffect por fetch real
  useEffect(() => {
    // Cuando el usuario inicia sesión, intentar cargar su perfil y misiones completadas
    // desde Supabase (canónico). Si falla, se usa el localStorage ya cargado arriba.
    const loadFromServer = async () => {
      if (!user?.id) return;
      try {
        const supabase = createSupabaseClient();

        // Cargar XP/level desde profiles
        const { data: profileData, error: profileErr } = await supabase
          .from("profiles")
          .select("xp, level")
          .eq("id", user.id)
          .single();

        if (!profileErr && profileData) {
          const xp = (profileData as any).xp || 0;
          setUserXP(xp);
          try { localStorage.setItem(storageKey("gameXP"), String(xp)); } catch (e) {}
        }

        // Cargar misiones completadas y pruebas
        const { data: completedRows, error: missionsErr } = await supabase
          .from("completed_missions")
          .select("mission_id, proof_url, proof_text")
          .eq("user_id", user.id);

        if (!missionsErr && Array.isArray(completedRows)) {
          const newCompleted = (completedRows as any[]).map((r) => Number(r.mission_id));
          const newMissionData: Record<number, any> = {};
          (completedRows as any[]).forEach((r) => {
            if (r.mission_id) newMissionData[Number(r.mission_id)] = { proof_url: r.proof_url || null, proof_text: r.proof_text || null };
          });

          setCompletedMissions(newCompleted);
          setMissionData((prev) => ({ ...prev, ...newMissionData }));

          try {
            localStorage.setItem(storageKey("completedMissions"), JSON.stringify(newCompleted));
            localStorage.setItem(storageKey("missionData"), JSON.stringify({ ...(JSON.parse(localStorage.getItem(storageKey("missionData")) || "{}")), ...newMissionData }));
          } catch (e) {
            console.error("Error saving server data to localStorage", e);
          }
        }
      } catch (e) {
        console.error("Error loading user data from server:", e);
      }
    };

    loadFromServer();
  }, [user?.id]);

  // Guardar XP en localStorage cuando cambia (por usuario)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const key = storageKey("gameXP");
      localStorage.setItem(key, userXP.toString());
    } catch (e) {
      console.error("Error saving XP to localStorage", e);
    }
  }, [userXP, user?.id]);

  // Guardar misiones completadas en localStorage cuando cambian (por usuario)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const key = storageKey("completedMissions");
      localStorage.setItem(key, JSON.stringify(completedMissions));
    } catch (e) {
      console.error("Error saving completedMissions to localStorage", e);
    }
  }, [completedMissions, user?.id]);

  // Guardar datos de misiones en localStorage cuando cambian (por usuario)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const key = storageKey("missionData");
      localStorage.setItem(key, JSON.stringify(missionData));
    } catch (e) {
      console.error("Error saving missionData to localStorage", e);
    }
  }, [missionData, user?.id]);

  return (
    <div className="min-h-screen pb-24 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      <header className="sticky top-0 z-50 bg-purple-900/90 backdrop-blur p-4 border-b border-purple-500/30">
        <h1 className="text-2xl font-orbitron font-bold text-center glow text-white">LEVEL-UP EVENTS</h1>

        {currentScreen !== "home" && (
          <div className="mt-4 max-w-md mx-auto">
            <div className="flex justify-between text-xs font-bold mb-1 text-purple-200">
              <span>LVL {level}</span>
              <span>{userXP} / {xpForNextLevel} XP</span>
            </div>
            <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-purple-500/30">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </header>

      <main className="p-4 max-w-3xl mx-auto">
        {currentScreen === "home" && (
          <div className="grid gap-4">
            <div
              onClick={() => setCurrentScreen("missions")}
              className="mission-card p-6 rounded-xl cursor-pointer hover:scale-[1.02]"
            >
              <h3 className="font-orbitron text-xl font-bold text-white">Afterparty Gamergy 2025</h3>
              <p className="text-green-400 text-sm animate-pulse">● AVAILABLE</p>
            </div>

            <div className="mission-card locked p-6 rounded-xl opacity-50">
              <h3 className="font-orbitron text-xl font-bold text-white">Coming Soon</h3>
              <p className="text-gray-400 text-sm">🔒 LOCKED</p>
            </div>
          </div>
        )}

        {currentScreen === "missions" && !selectedMission && (
          <div className="grid gap-3">
            {MISSIONS.map((mission) => {
              const unlocked = isMissionUnlocked(mission);
              return (
                <div
                  key={mission.id}
                  onClick={() => unlocked && setSelectedMission(mission.id)}
                  className={`mission-card p-4 rounded-xl flex justify-between items-center ${completedMissions.includes(mission.id) ? "border-green-500" : ""} ${!unlocked ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:scale-[1.01]"}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${completedMissions.includes(mission.id) ? "bg-green-600" : "bg-purple-600"}`}>
                      {completedMissions.includes(mission.id) ? "✓" : mission.id}
                    </div>
                    <div>
                      <h4 className="font-orbitron font-bold text-white">{mission.name}</h4>
                      <p className="text-xs text-purple-300">{mission.goal.substring(0, 60)}{mission.goal.length > 60 ? "..." : ""}</p>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <span className="block font-bold text-purple-400">+{mission.reward} XP</span>
                    {!unlocked && <span className="text-xs text-yellow-300">Unlocks at {mission.unlockTime}</span>}
                    {completedMissions.includes(mission.id) && (
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); handleDeleteMission(mission.id); }}
                        title="Eliminar misión completada"
                        aria-label={`Eliminar misión ${mission.name}`}
                        className="text-red-400 hover:text-red-200 mt-1 p-1 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {selectedMission && (
          <div className="p-4 bg-purple-900/50 rounded-xl border border-purple-500">
            <button onClick={() => setSelectedMission(null)} className="mb-4 text-sm text-purple-300">← Back</button>
            <h2 className="text-2xl font-bold mb-2">{MISSIONS.find((m) => m.id === selectedMission)?.name}</h2>
            <p className="mb-4">{MISSIONS.find((m) => m.id === selectedMission)?.goal}</p>

            {/* Mostrar si ya está completada */}
            {completedMissions.includes(selectedMission) && (
              <div className="p-4 bg-green-900/30 border border-green-500 rounded-lg mb-4">
                <div className="flex justify-between items-start">
                  <p className="text-green-400 font-bold">✓ MISSION COMPLETED!</p>
                  <button
                    type="button"
                    onClick={() => handleDeleteMission(selectedMission)}
                    title="Eliminar misión completada"
                    aria-label={`Eliminar misión ${MISSIONS.find((m) => m.id === selectedMission)?.name}`}
                    className="text-red-400 hover:text-red-200 p-1 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-green-300 text-sm">+{MISSIONS.find((m) => m.id === selectedMission)?.reward} XP earned</p>

                {/* Show uploaded image/video if present */}
                {missionData[selectedMission]?.proof_url && (
                  <div className="mt-3">
                    <p className="text-sm text-gray-300 mb-2">Uploaded proof:</p>
                    <img src={missionData[selectedMission].proof_url} alt="Proof" className="max-w-full h-48 object-cover rounded-lg" />
                  </div>
                )}

                {/* Show proof_text and possible rating encoded in it */}
                {missionData[selectedMission]?.proof_text && (
                  <div className="mt-3 text-sm text-gray-200">
                    <p className="text-sm text-gray-300 mb-1">Your submission:</p>
                    {(() => {
                      const raw: string = missionData[selectedMission].proof_text;
                      if (raw.startsWith("RATING:")) {
                        const parts = raw.split("\n");
                        const ratingPart = parts[0].split(":")[1] || "0";
                        const ratingNum = parseInt(ratingPart, 10) || 0;
                        const comment = parts.slice(1).join("\n");
                        return (
                          <div>
                            <div className="mb-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <span key={i} className={`text-lg ${i < ratingNum ? "text-yellow-400" : "text-gray-500"}`}>★</span>
                              ))}
                            </div>
                            {comment && <pre className="whitespace-pre-wrap text-xs text-gray-300 bg-black/20 p-2 rounded">{comment}</pre>}
                          </div>
                        );
                      }
                      return <pre className="whitespace-pre-wrap text-xs text-gray-300 bg-black/20 p-2 rounded">{raw}</pre>;
                    })()}
                  </div>
                )}
              </div>
            )}

            {/* Zona de interacción básica por tipo */}
            {!completedMissions.includes(selectedMission) && (
              <>
                {MISSIONS.find((m) => m.id === selectedMission)?.type === "text" && (
                  <MissionTextForm missionId={selectedMission} onComplete={handleMissionComplete} />
                )}

                {MISSIONS.find((m) => m.id === selectedMission)?.type === "code" && (
                  <MissionCodeForm missionId={selectedMission} onComplete={handleMissionComplete} correctCode={(MISSIONS.find((m) => m.id === selectedMission) as any).correctCode} />
                )}

                {(MISSIONS.find((m) => m.id === selectedMission)?.type === "photo" || MISSIONS.find((m) => m.id === selectedMission)?.type === "video") && (
                  <MissionUploadForm missionId={selectedMission} onComplete={handleMissionComplete} user={user} missionData={missionData[selectedMission]} />
                )}
              </>
            )}
          </div>
        )}

        {currentScreen === "ranking" && <RankingScreen key={user?.id} currentUserId={user?.id} userXP={userXP} completedMissions={completedMissions} />}
        {currentScreen === "profile" && <ProfileScreen key={user?.id} userId={user?.id} userXP={userXP} completedMissions={completedMissions} />}
        {currentScreen === "settings" && <SettingsScreen userId={user?.id} email={user?.email} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-[#1e1b3c] border-t border-purple-500 p-3 flex justify-around">
        <button onClick={() => setCurrentScreen("home")} className={currentScreen === "home" ? "text-purple-400" : "text-gray-400"}>🏠 Home</button>
        <button onClick={() => setCurrentScreen("ranking")} className={currentScreen === "ranking" ? "text-purple-400" : "text-gray-400"}>🏆 Ranking</button>
        <button onClick={() => setCurrentScreen("profile")} className={currentScreen === "profile" ? "text-purple-400" : "text-gray-400"}>👤 Profile</button>
        <button onClick={() => setCurrentScreen("settings")} className={currentScreen === "settings" ? "text-purple-400" : "text-gray-400"}>⚙️ Settings</button>
      </nav>
    </div>
  );
}

/* -------------------------- Subcomponents simples -------------------------- */

function MissionTextForm({ missionId, onComplete }: { missionId: number; onComplete: (id: number, data: any) => void; }) {
  const [value, setValue] = useState("");
  const [rating, setRating] = useState<number>(0);

  const handleSubmit = () => {
    const text = value.trim();

    // Special validation for TRIVIA mission (id: 5)
    if (missionId === 5) {
      const allowed = ["faker", "sk", "t1", "skt"];
      const tokens = (text.toLowerCase().match(/\b[\w\d]+\b/g) || []).map((t) => t.toLowerCase());
      const ok = tokens.some((t) => allowed.includes(t));
      if (!ok) return alert("Incorrect answer. Try again.");
      onComplete(missionId, { proof_text: text });
      return;
    }

    // For mission 8: allow text OR rating (or both). If neither present, ask user.
    if (missionId === 8) {
      if (text.length === 0 && rating === 0) return alert("Please add a comment or give a rating.");
      // Encode rating into proof_text so backend stores it in the same column
      let proofText = "";
      if (rating > 0) {
        proofText = `RATING:${rating}`;
        if (text.length > 0) proofText += `\n${text}`;
      } else {
        proofText = text;
      }
      onComplete(missionId, { proof_text: proofText });
      return;
    }

    // Default: require text
    if (text.length === 0) return alert("Please add your answer.");
    onComplete(missionId, { proof_text: text });
  };

  return (
    <div>
      <textarea value={value} onChange={(e) => setValue(e.target.value)} placeholder="Write your answer..." className="w-full p-3 rounded-md bg-black/30 text-white mb-3" />

      {/* If missionId 8, show star rating UI */}
      {missionId === 8 && (
        <div className="mb-3">
          <p className="text-sm text-gray-300 mb-2">Valora tu experiencia:</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                className={`text-2xl ${rating >= n ? "text-yellow-400" : "text-gray-500"}`}
                aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
      )}

      <button onClick={handleSubmit} className="w-full py-3 bg-green-600 rounded-lg font-bold">Submit</button>
    </div>
  );
}

function MissionCodeForm({ missionId, onComplete, correctCode }: { missionId: number; onComplete: (id: number, data: any) => void; correctCode: string; }) {
  const [code, setCode] = useState("");
  const tryCode = () => {
    if (code.trim() === correctCode) {
      onComplete(missionId, { proof_text: code });
    } else {
      alert("Código incorrecto. Intenta de nuevo.");
    }
  };
  return (
    <div>
      <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter code..." className="w-full p-3 rounded-md bg-black/30 text-white mb-3" />
      <button onClick={tryCode} className="w-full py-3 bg-green-600 rounded-lg font-bold">Submit Code</button>
    </div>
  );
}

function MissionUploadForm({ missionId, onComplete, user, missionData }: { missionId: number; onComplete: (id: number, data: any) => void; user: any; missionData?: any }) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(missionData?.proof_url || null);

  const uploadToSupabase = async () => {
    if (!file) return alert("Please select a file.");
    if (!user?.id) return alert("User not authenticated");
    setLoading(true);
    try {
      // Use server API to upload (bypasses RLS on Storage)
      const formData = new FormData();
      formData.append("file", file);
      formData.append("userId", user.id);
      formData.append("missionId", String(missionId));

      const res = await fetch("/api/game/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert("Upload failed: " + (err?.error || res.statusText));
        setLoading(false);
        return;
      }

      const json = await res.json();
      const publicUrl = json.url || null;
      setPreview(publicUrl);

      // Call onComplete with proof_url
      onComplete(missionId, { proof_url: publicUrl, proof_filename: json.path });
    } catch (e) {
      console.error(e);
      alert("Upload error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*,video/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="mb-3" />
      <button onClick={uploadToSupabase} disabled={loading} className="w-full py-3 bg-green-600 rounded-lg font-bold">{loading ? "Uploading…" : "Upload & Complete"}</button>
      {preview && (
        <div className="mt-4">
          <p className="text-sm text-gray-300 mb-2">Preview:</p>
          <img src={preview} alt="Preview" className="max-w-full h-48 object-cover rounded-lg" />
        </div>
      )}
      <p className="text-xs text-gray-300 mt-2">Nota: Esto sube a Supabase Storage y registra la misión.</p>
    </div>
  );
}