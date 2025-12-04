"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error("Error iniciando sesión:", error.message);
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setErrorMsg("Error iniciando sesión");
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
          <h1
            className="orbitron text-3xl font-bold text-white"
            style={{
              textShadow:
                "0 0 10px rgba(139,92,246,0.8), 0 0 20px rgba(139,92,246,0.6), 0 0 30px rgba(139,92,246,0.4)",
            }}
          >
            ¡Únete a la aventura y gana recompensas!
          </h1>
          <p className="text-sm text-purple-200 mt-2">Regístrate y consigue recompensas al completar misiones dentro del evento.</p>
        </div>

        <div
          className="rounded-xl p-6"
          style={{
            background: 'linear-gradient(145deg, #1e1b3c, #2d2656)',
            border: '2px solid rgba(139,92,246,0.25)',
            boxShadow: '0 10px 30px rgba(139,92,246,0.12)',
          }}
        >
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-purple-400 text-xs">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded p-2 text-white text-xs mt-1 transition-all"
                placeholder="tu@correo.com"
                style={{
                  background: 'rgba(0,0,0,0.32)',
                  border: '2px solid rgba(139,92,246,0.18)',
                  boxShadow: 'inset 0 0 10px rgba(0,0,0,0.25)',
                }}
              />
            </div>

            <div>
              <label className="text-purple-400 text-xs">Contraseña</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded p-2 text-white text-xs mt-1 transition-all"
                placeholder="••••••••"
                style={{
                  background: 'rgba(0,0,0,0.32)',
                  border: '2px solid rgba(139,92,246,0.18)',
                  boxShadow: 'inset 0 0 10px rgba(0,0,0,0.25)',
                }}
              />
            </div>

            {errorMsg && <div className="text-red-400 text-xs">{errorMsg}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg p-3 font-bold text-sm"
              style={{
                background: 'linear-gradient(90deg, #8b5cf6, #a78bfa, #c4b5fd)',
                color: 'white',
                boxShadow: '0 8px 24px rgba(139,92,246,0.22)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {loading ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>
          </form>

          <p className="text-center text-sm pt-4" style={{ color: 'rgba(220, 220, 255, 0.9)' }}>
            ¿No tienes una cuenta?{" "}
            <Link href="/auth/register">
              <a
                style={{ color: '#a78bfa', textDecoration: 'underline' }}
              >
                Regístrate
              </a>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
