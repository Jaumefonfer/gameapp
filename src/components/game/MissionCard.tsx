import { Mission } from "@/data/missions";

interface MissionCardProps {
  mission: Mission;
  isCompleted: boolean;
  onClick: (id: number) => void;
}

export default function MissionCard({
  mission,
  isCompleted,
  onClick,
}: MissionCardProps) {
  return (
    <div
      onClick={() => onClick(mission.id)}
      className={`
        relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer
        flex items-center justify-between gap-4
        ${
          isCompleted
            ? "bg-green-900/20 border-green-500/50"
            : "bg-[#1e1b3c] border-purple-500/20 hover:border-purple-500/60 hover:bg-[#25214a]"
        }
      `}
    >
      <div className="flex items-center gap-4">
        {/* Badge de Número o Check */}
        <div
          className={`
          w-10 h-10 rounded-full flex items-center justify-center font-orbitron font-bold text-lg shrink-0
          ${
            isCompleted
              ? "bg-green-500 text-black"
              : "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
          }
        `}
        >
          {isCompleted ? "✓" : mission.id}
        </div>

        {/* Info */}
        <div>
          <h4
            className={`font-orbitron font-bold ${
              isCompleted ? "text-green-400" : "text-white"
            }`}
          >
            {mission.name}
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <span
              className={`text-xs px-2 py-0.5 rounded font-bold ${
                isCompleted
                  ? "bg-green-500/20 text-green-300"
                  : "bg-purple-500/20 text-purple-300"
              }`}
            >
              +{mission.reward} XP
            </span>
            {mission.unlockTime && !isCompleted && (
              <span className="text-xs text-yellow-500 font-medium">
                🕒 {mission.unlockTime}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Flecha indicadora */}
      {!isCompleted && (
        <div className="text-purple-500/50 text-2xl font-thin">›</div>
      )}
    </div>
  );
}