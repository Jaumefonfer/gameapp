import { Metadata } from "next";
import { redirect } from "next/navigation";

// required by Nextra
export const metadata: Metadata = {
  title: "ShipFree",
};

// Redirect root to registration page so app opens at /auth/register
export default function Home() {
  redirect("/auth/register");
}
