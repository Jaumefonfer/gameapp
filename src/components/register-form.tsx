"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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

              <p>
                You can manage cookie preferences in your browser settings. Most
                browsers allow you to refuse cookies or alert you when cookies
                are being sent.
              </p>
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
                By using our services, you agree that any information, images, content, or other materials you provide may be used for informational and commercial purposes, including possible publication on the internet.
                By submitting such content, you grant us the necessary rights to use it in our communications, promotional materials, or digital platforms.
                Your personal information is protected with industry-standard security measures.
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
            <Button
              onClick={onClose}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      alert("Please accept the terms and conditions to register.");
      return;
    }

    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      console.error("Error registering:", error.message);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="space-y-6">
      {/* Bloque informativo */}
      <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          Upon registration, we will send you a confirmation email. If you don't
          receive it, please check your spam folder.
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Checkbox con términos legales */}
        <div className="flex items-start gap-3 pt-2">
          <input
            id="terms"
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            className="mt-1 w-4 h-4 cursor-pointer accent-blue-600"
          />
          <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer">
            I accept the{" "}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="text-blue-600 hover:underline font-medium"
            >
              Terms and Conditions, Privacy Policy, and Data Protection
            </button>
          </label>
        </div>

        {/* Botón de registro */}
        <Button
          type="submit"
          disabled={!termsAccepted}
          className={`w-full ${
            !termsAccepted
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-blue-700"
          }`}
        >
          Register
        </Button>
      </form>

      <p className="text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-500 hover:underline">
          Login
        </Link>
      </p>

      {/* Modal */}
      <TermsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
