"use client";

interface Reward {
  name: string;
  xpRequired: number;
  description: string;
  icon: string;
}

const REWARDS: Reward[] = [
  { name: "Welcome Badge", xpRequired: 0, description: "You joined the event!", icon: "🎮" },
  { name: "Starter Pack", xpRequired: 500, description: "Free drink ticket", icon: "🎁" },
  { name: "VIP Access", xpRequired: 1500, description: "Priority entry to game zones", icon: "⭐" },
  { name: "Exclusive Merch", xpRequired: 3000, description: "Limited edition t-shirt", icon: "👕" },
  { name: "Grand Prize", xpRequired: 5000, description: "Gaming setup raffle entry", icon: "🏆" },
];

export default function RewardsScreen({ userXP }: { userXP: number }) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold font-orbitron mb-4 text-center glow">🎁 REWARDS</h2>
      <p className="text-center text-gray-300 mb-6">Earn XP to unlock amazing rewards!</p>

      <div className="space-y-4">
        {REWARDS.map((reward, index) => {
          const isUnlocked = userXP >= reward.xpRequired;
          return (
            <div
              key={index}
              className={`mission-card p-5 rounded-xl flex items-center justify-between ${
                isUnlocked ? "border-green-500" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{reward.icon}</span>
                <div>
                  <h3 className="font-bold text-lg text-white">{reward.name}</h3>
                  <p className="text-sm text-gray-300">{reward.description}</p>
                </div>
              </div>
              <div className="text-right">
                {isUnlocked ? (
                  <span className="text-green-400 font-bold">✓ UNLOCKED</span>
                ) : (
                  <span className="text-purple-400 font-bold">{reward.xpRequired} XP</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
