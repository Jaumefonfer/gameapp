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
      xpForNextLevel = LEVEL_THRESHOLDS[i + 1]
        ? LEVEL_THRESHOLDS[i + 1].totalXP
        : LEVEL_THRESHOLDS[i].totalXP + 2500;
      break;
    }
  }
  return { level: currentLevel, xpForNextLevel };
}

export function addXp(currentXp: number, gainedXp: number) {
  const newXp = currentXp + gainedXp;
  const { level } = calculateLevel(newXp);
  return { newXp, newLevel: level };
}
