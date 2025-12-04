export interface Mission {
  id: number;
  name: string;
  goal: string;
  notes?: string;
  clue?: string;
  correctCode?: string;
  reward: number;
  type: "text" | "code" | "photo";
  requiredCount?: number;
  unlockTime: string | null; // Formato "HH:MM" o null
}

export const MISSIONS: Mission[] = [
  {
    id: 1,
    name: "DJ MASTER",
    goal: "Escribe el nombre de 3 canciones que quieras escuchar esta noche.",
    notes: "No hay respuestas incorrectas, ¡queremos saber tus gustos!",
    reward: 50,
    type: "text",
    requiredCount: 3,
    unlockTime: null,
  },
  {
    id: 2,
    name: "EASTER EGG",
    goal: "Encuentra el código oculto e ingrésalo.",
    clue: "Time to go Away From Keyboard.",
    correctCode: "need support for one more shot",
    reward: 50,
    type: "code",
    unlockTime: null,
  },
  {
    id: 3,
    name: "PHOTO MODE",
    goal: "Tómate una foto en el photocall oficial y súbela.",
    reward: 100,
    type: "photo",
    unlockTime: null,
  },
  {
    id: 4,
    name: "FIND YOUR DUO",
    goal: "Encuentra a la persona con la misma carta que tú.",
    reward: 100,
    type: "photo",
    unlockTime: null,
  },
  {
    id: 5,
    name: "GAME ZONE",
    goal: "Escribe el nombre de 3 zonas de juego diferentes.",
    reward: 50,
    type: "text",
    requiredCount: 3,
    unlockTime: null,
  },
  {
    id: 6,
    name: "THE SHOW",
    goal: "Sube una captura de tu historia de IG etiquetando a @keybladerap.",
    reward: 300,
    type: "photo",
    unlockTime: "02:15",
  },
  {
    id: 7,
    name: "MVP",
    goal: "Reúne 3 sellos de bebidas y muestra la foto.",
    reward: 100,
    type: "photo",
    unlockTime: null,
  },
  {
    id: 8,
    name: "LORE BOMB",
    goal: "Foto resumen de la noche en X con #AfterpartyGamergy2025.",
    reward: 150,
    type: "photo",
    unlockTime: null,
  },
  {
    id: 9,
    name: "GG, EZ CLAP",
    goal: "Reúne 5 sellos de bebidas.",
    reward: 250,
    type: "photo",
    unlockTime: null,
  },
  {
    id: 10,
    name: "FINISH HIM",
    goal: "Video bailando un emote gamer con amigos.",
    notes: "Tus amigos pueden usar el mismo video.",
    reward: 350,
    type: "photo",
    unlockTime: "03:30",
  },
];

export const LEVEL_THRESHOLDS = [
  { level: 0, xpNeeded: 0, totalXP: 0 },
  { level: 1, xpNeeded: 500, totalXP: 500 },
  { level: 2, xpNeeded: 1000, totalXP: 1500 },
  { level: 3, xpNeeded: 1500, totalXP: 3000 },
  { level: 4, xpNeeded: 2000, totalXP: 5000 },
];

export function calculateLevel(xp: number) {
  let currentLevel = 0;
  let xpForNextLevel = 500;

  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i].totalXP) {
      currentLevel = LEVEL_THRESHOLDS[i].level;
      if (i < LEVEL_THRESHOLDS.length - 1) {
        xpForNextLevel = LEVEL_THRESHOLDS[i + 1].totalXP;
      } else {
        xpForNextLevel = LEVEL_THRESHOLDS[i].totalXP + 2500;
      }
      break;
    }
  }

  return { level: currentLevel, xpForNextLevel };
}

export function checkMissionUnlocked(mission: Mission) {
  if (!mission.unlockTime) return true;
  // Lógica simple: Desbloquear si existe hora (para demo desbloqueamos todo o usamos hora real)
  // Para producción, compararías con new Date()
  return true; 
}