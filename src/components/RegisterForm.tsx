"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const supabase = createClient();

  const validateUsername = (u: string) => {
    const cleaned = u.trim();
    if (cleaned.length < 2) return "El username debe tener al menos 2 caracteres";
    if (cleaned.length > 50) return "El username no puede tener más de 50 caracteres";
    return "";
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const v = validateUsername(username);
    if (v) {
      setErrorMsg(v);
      return;
    }

    setLoading(true);
    try {
      // First, check if username already exists
      const { data: existing } = await supabase
        .from("profiles")
        .select("id")
        .eq("username", username)
        .maybeSingle();

      if (existing) {
        setErrorMsg("El username ya existe, elige otro");
        setLoading(false);
        return;
      }

      // Sign up with email and password only
      const { data: authData, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        console.error("Error registering:", error.message);
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      // Wait a moment for trigger to create profile, then manually insert username
      if (authData?.user?.id) {
        // Small delay to ensure trigger has run (slightly longer to be safer)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Try updating profile via server admin API to avoid RLS/client-perms issues
        try {
          const resp = await fetch("/api/game/profile", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_id: authData.user.id, username }),
          });

          if (!resp.ok) {
            const errJson = await resp.json().catch(() => ({}));
            console.error("Server profile update failed:", errJson || resp.statusText);
          }
        } catch (e) {
          console.error("Network error calling server profile PUT:", e);
        }

        // Fallback: try updating from the client (may fail if RLS blocks it)
        try {
          const { error: updateError } = await supabase
            .from("profiles")
            .update({ username })
            .eq("id", authData.user.id);
          if (updateError) {
            console.error("Client-side profile update error:", updateError);
          }
        } catch (e) {
          console.error("Client-side update threw:", e);
        }
      }

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setErrorMsg("Error registrando usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        fontFamily: "'Rajdhani', sans-serif",
      }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="orbitron glow text-3xl font-bold text-white">¡Únete a la aventura y gana recompensas!</h1>
          <p className="text-sm text-gray-300 mt-2">Regístrate y consigue recompensas al completar misiones dentro del evento.</p>
        </div>

        <div className="bg-purple-900/40 rounded-xl border border-purple-500 p-6 glow-box">
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-purple-400 text-xs">Username</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-black/30 border border-purple-500/30 rounded p-2 text-white text-xs mt-1"
                placeholder="Elige un username"
              />
            </div>

            <div>
              <label className="text-purple-400 text-xs">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-black/30 border border-purple-500/30 rounded p-2 text-white text-xs mt-1"
                placeholder="tu@correo.com"
              />
            </div>

            <div>
              <label className="text-purple-400 text-xs">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-black/30 border border-purple-500/30 rounded p-2 text-white text-xs mt-1"
                placeholder="••••••••"
              />
            </div>

            {errorMsg && <div className="text-red-400 text-xs">{errorMsg}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-lg p-3 font-bold text-sm"
            >
              {loading ? "Registrando..." : "Registrarme"}
            </button>
          </form>

          <p className="text-center text-sm pt-4 text-gray-300">
            ¿Ya tienes una cuenta? {" "}
            <Link href="/auth/login" className="text-blue-400 hover:underline">
              Iniciar sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
