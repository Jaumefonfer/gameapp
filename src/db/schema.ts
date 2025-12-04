// src/db/schema.ts
import { integer, pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";

// Perfil de usuario extendido (vinculado a Supabase Auth)
export const profilesTable = pgTable("profiles", {
  id: uuid("id").primaryKey(), // Vinculado al auth.users de Supabase
  email: text("email"),
  username: text("username"),
  xp: integer("xp").default(0).notNull(),
  level: integer("level").default(0).notNull(),
  avatar_url: text("avatar_url"),
});

// Registro de misiones completadas
export const completedMissionsTable = pgTable("completed_missions", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  user_id: uuid("user_id").references(() => profilesTable.id).notNull(),
  mission_id: integer("mission_id").notNull(), // ID de tu array de misiones (1-10)
  event_id: text("event_id").notNull(), // "gamergy2025"
  proof_text: text("proof_text"), // Para misiones de texto/código
  proof_url: text("proof_url"),   // Para fotos subidas a Supabase Storage
  completed_at: timestamp("completed_at").defaultNow(),
});