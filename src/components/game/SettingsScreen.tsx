"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface SettingsData {
  language: string;
  notifications_enabled: boolean;
  email: string;
  username: string | null;
}

export default function SettingsScreen({ userId, email }: { userId: string; email: string }) {
  const [settings, setSettings] = useState<SettingsData>({
    language: "en",
    notifications_enabled: true,
    email,
    username: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState<"" | "success" | "error">("");
  const [loggingOut, setLoggingOut] = useState(false);

  const router = useRouter();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("profiles")
        .select("language, notifications_enabled, username")
        .eq("id", userId)
        .single();

      if (error) {
        console.error(error);
      } else if (data) {
        setSettings((prev) => ({
          ...prev,
          ...(data as any),
        }));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/game/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          language: settings.language,
          notifications_enabled: settings.notifications_enabled,
          username: settings.username,
        }),
      });

      if (!res.ok) {
        alert("Error saving settings");
        return;
      }

      alert("Settings saved!");
    } catch (e) {
      console.error(e);
      alert("Error saving settings");
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    setLoggingOut(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      router.push("/auth/login");
    } catch (e) {
      console.error(e);
      alert("Error signing out");
    } finally {
      setLoggingOut(false);
    }
  };

  const sendFeedback = async () => {
    if (!feedback.trim()) return alert("Please write feedback first");

    try {
      const res = await fetch("/api/game/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          feedback: feedback.trim(),
        }),
      });

      if (!res.ok) {
        setFeedbackStatus("error");
        return;
      }

      setFeedbackStatus("success");
      setFeedback("");
      setTimeout(() => setFeedbackStatus(""), 3000);
    } catch (e) {
      console.error(e);
      setFeedbackStatus("error");
    }
  };

  if (loading) return <div className="text-center text-gray-300 p-4">Loading settings...</div>;

  return (
    <div className="p-4 space-y-4 max-h-screen overflow-y-auto pb-24">
      <h2 className="text-2xl font-bold font-orbitron mb-4 text-center glow">⚙️ SETTINGS</h2>

      {/* Account Info */}
      <div className="bg-purple-900/50 rounded-xl border border-purple-500 p-4">
        <h3 className="font-bold text-purple-300 mb-3">Account</h3>
        <div className="space-y-3 text-sm">
          <div>
            <label className="text-purple-400 text-xs">Email</label>
            <div className="bg-black/30 p-2 rounded text-gray-300 text-xs mt-1">{settings.email}</div>
          </div>
          <div>
            <label className="text-purple-400 text-xs">Username/Alias</label>
            <input
              type="text"
              value={settings.username || ""}
              onChange={(e) => setSettings((prev) => ({ ...prev, username: e.target.value }))}
              className="w-full bg-black/30 border border-purple-500/30 rounded p-2 text-white text-xs mt-1"
              placeholder="Enter username"
            />
          </div>
          <div className="mt-3">
            <button
              onClick={saveSettings}
              disabled={saving}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded p-2 text-xs font-bold"
            >
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </div>
          <div className="mt-2">
            <button
              onClick={handleSignOut}
              disabled={loggingOut}
              className="w-full bg-red-600 hover:bg-red-700 text-white rounded p-2 text-xs font-bold"
            >
              {loggingOut ? "Cerrando sesión..." : "Cerrar sesión"}
            </button>
          </div>
        </div>
      </div>

      {/* Feedback */}
      <div className="bg-purple-900/50 rounded-xl border border-purple-500 p-4">
        <h3 className="font-bold text-purple-300 mb-3">Send Feedback</h3>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Tell us what you think..."
          className="w-full bg-black/30 border border-purple-500/30 rounded p-3 text-white text-xs mb-2 h-20"
        />
        <button
          onClick={sendFeedback}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded p-2 text-xs font-bold"
        >
          Send Feedback
        </button>
        {feedbackStatus === "success" && <div className="text-green-400 text-xs mt-2">✓ Feedback sent!</div>}
        {feedbackStatus === "error" && <div className="text-red-400 text-xs mt-2">✗ Error sending feedback</div>}
      </div>
    </div>
  );
}
