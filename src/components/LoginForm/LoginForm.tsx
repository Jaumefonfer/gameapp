"use client";

import SEO from "@/utils/seo";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      console.error("Error logging in:", error.message);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <>
      <SEO
        title="My SaaS Boilerplate"
        description="A Next.js TypeScript Login form."
        canonicalUrl="https://yourdomain.com"
        ogImageUrl="https://yourdomain.com/og-image.png"
        twitterHandle="yourtwitterhandle"
      />
      <div
        className="min-h-screen flex items-center justify-center px-6 py-12"
        style={{
          background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
          fontFamily: "'Rajdhani', sans-serif",
        }}
      >
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <h2
              className="orbitron text-3xl font-bold text-white"
              style={{
                textShadow:
                  "0 0 10px rgba(139,92,246,0.8), 0 0 20px rgba(139,92,246,0.6), 0 0 30px rgba(139,92,246,0.4)",
              }}
            >
              Inicia sesión
            </h2>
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
                <Label htmlFor="email" className="text-purple-300 text-xs">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1 text-white text-xs rounded p-2"
                  style={{
                    background: 'rgba(0,0,0,0.32)',
                    border: '2px solid rgba(139,92,246,0.18)',
                    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.25)'
                  }}
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-purple-300 text-xs">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1 text-white text-xs rounded p-2"
                  style={{
                    background: 'rgba(0,0,0,0.32)',
                    border: '2px solid rgba(139,92,246,0.18)',
                    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.25)'
                  }}
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-lg p-3 font-bold text-sm"
                style={{
                  background: 'linear-gradient(90deg, #8b5cf6, #a78bfa, #c4b5fd)',
                  color: 'white',
                  boxShadow: '0 8px 24px rgba(139,92,246,0.22)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                Iniciar sesión
              </Button>
            </form>

            <p className="text-center text-sm pt-4" style={{ color: 'rgba(220,220,255,0.9)' }}>
              ¿No tienes una cuenta?{" "}
              <Link href="/auth/register" style={{ color: '#a78bfa', textDecoration: 'underline' }}>
                Regístrate
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
