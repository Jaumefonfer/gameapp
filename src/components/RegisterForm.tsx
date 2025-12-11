"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

// Modal Component for Terms
function TermsModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"terms" | "cookies" | "privacy">(
    "terms"
  );

  const tabs = [
    { id: "terms", label: "Terms & Conditions" },
    { id: "cookies", label: "Cookies Policy" },
    { id: "privacy", label: "Privacy & Data Protection" },
  ] as const;

  const getContent = () => {
    switch (activeTab) {
      case "terms":
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Terms and Conditions
            </h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">•</span>
                <span>
                  You must provide accurate and complete registration information
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">•</span>
                <span>
                  You are responsible for maintaining the security of your
                  account
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">•</span>
                <span>
                  We reserve the right to modify or cancel the event at any time
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">•</span>
                <span>
                  All personal data collected will be used in accordance with our
                  privacy policy
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">•</span>
                <span>
                  Your data may be used for commercial purposes, including
                  marketing communications
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">•</span>
                <span>
                  You may unsubscribe from marketing communications at any time
                </span>
              </li>
            </ul>
          </div>
        );

      case "cookies":
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Cookies Policy
            </h3>
            <div className="space-y-4 text-sm text-gray-700">
              <p>
                Cookies are small text files stored on your device that help us
                provide and improve our services. We use different types of
                cookies to enhance your experience.
              </p>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Types of Cookies:
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <div>
                      <span className="font-medium text-gray-900">
                        Essential Cookies:
                      </span>
                      <p className="text-gray-600">
                        Required for basic website functionality and security.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <div>
                      <span className="font-medium text-gray-900">
                        Analytics Cookies:
                      </span>
                      <p className="text-gray-600">
                        Help us understand how users interact with our services.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <div>
                      <span className="font-medium text-gray-900">
                        Marketing Cookies:
                      </span>
                      <p className="text-gray-600">
                        Used to track advertising effectiveness and personalize
                        content.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "privacy":
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Privacy Policy & Data Protection
            </h3>
            <div className="space-y-4 text-sm text-gray-700">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Data Collection:
                </h4>
                <p>
                  We collect personal information such as your name, email
                  address, and other details necessary for registration and
                  service provision.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  How We Use Your Data:
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Account registration and authentication</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Sending important notifications and updates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Marketing communications (with your consent)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Improving our services and user experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Complying with legal obligations</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Your Rights:
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Right to access your personal data</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Right to correct inaccurate information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Right to request deletion of your data</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Right to data portability</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Right to withdraw your consent at any time</span>
                  </li>
                </ul>
              </div>

              <p>
                Your data is protected with industry-standard security measures.
                Your privacy is our priority.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay oscuro */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header con botón X */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Legal Documents</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition text-2xl font-bold leading-none"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 bg-gray-50">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 px-4 py-3 text-sm font-medium transition border-b-2 ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600 bg-white"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {getContent()}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 bg-gray-50 p-6">
            <button
              onClick={onClose}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-lg p-3 font-bold text-sm transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const router = useRouter();
  const supabase = createClient();

  const validateUsername = (u: string) => {
    const cleaned = u.trim();
    if (cleaned.length < 2) return "Username must be at least 2 characters long";
    if (cleaned.length > 50) return "Username cannot exceed 50 characters";
    return "";
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!termsAccepted) {
      setErrorMsg("You must accept the terms and conditions to register");
      return;
    }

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
        setErrorMsg("Username already exists, choose another one");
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
      setErrorMsg("Error registering user");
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
          <h1 className="orbitron glow text-3xl font-bold text-white">Join the adventure and earn rewards!</h1>
          <p className="text-sm text-gray-300 mt-2">Register and earn rewards by completing missions within the event.</p>
        </div>

        <div className="bg-purple-900/40 rounded-xl border border-purple-500 p-6 glow-box">
          {/* Bloque informativo */}
          <div className="bg-blue-50 border border-blue-300 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-900">
              Upon registration, we will send you a confirmation email. If you don't
              receive it, please check your spam folder.
            </p>
          </div>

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
                placeholder="Choose a username"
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
                placeholder="your@email.com"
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

            {/* Checkbox con términos legales */}
            <div className="flex items-start gap-3 pt-2">
              <input
                id="terms"
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1 w-4 h-4 cursor-pointer accent-purple-500"
              />
              <label htmlFor="terms" className="text-xs text-gray-200 cursor-pointer">
                I accept the{" "}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="text-purple-400 hover:text-purple-300 underline font-medium"
                >
                  Terms and Conditions, Privacy Policy, and Data Protection
                </button>
              </label>
            </div>

            {errorMsg && <div className="text-red-400 text-xs">{errorMsg}</div>}

            <button
              type="submit"
              disabled={loading || !termsAccepted}
              className={`w-full rounded-lg p-3 font-bold text-sm transition ${
                !termsAccepted || loading
                  ? "bg-gray-600 cursor-not-allowed opacity-50"
                  : "bg-purple-600 hover:bg-purple-700 text-white"
              }`}
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          <p className="text-center text-sm pt-4 text-gray-300">
            Already have an account? {" "}
            <Link href="/auth/login" className="text-blue-400 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Modal */}
      <TermsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
