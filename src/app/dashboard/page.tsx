import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import GameDashboard from "@/components/game/GameDashboard";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);

  // Obtener usuario autenticado
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Si quieres, carga aquí el perfil con XP real y pásalo a GameDashboard como prop.
  // Ejemplo (opcional):
  // const profile = await fetchProfileFromDb(user.id);
  // return <GameDashboard user={{ ...user, xp: profile.xp }} />;

  return <GameDashboard user={user} />;
}