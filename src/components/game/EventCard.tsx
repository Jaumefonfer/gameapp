interface EventCardProps {
  title: string;
  status: "available" | "locked";
  description: string;
  onClick?: () => void;
}

export default function EventCard({
  title,
  status,
  description,
  onClick,
}: EventCardProps) {
  const isLocked = status === "locked";

  return (
    <div
      onClick={!isLocked ? onClick : undefined}
      className={`
        relative overflow-hidden rounded-xl p-6 transition-all duration-300 border-2
        ${
          isLocked
            ? "border-gray-700 bg-gray-900/50 opacity-60 cursor-not-allowed"
            : "border-purple-500/50 bg-gradient-to-br from-[#1e1b3c] to-[#2d2656] cursor-pointer hover:scale-[1.02] hover:border-purple-400 shadow-lg hover:shadow-purple-500/20"
        }
      `}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-orbitron text-xl font-bold text-white">{title}</h3>
        {isLocked ? (
          <span className="text-xs font-bold bg-gray-800 text-gray-400 px-2 py-1 rounded">
            🔒 LOCKED
          </span>
        ) : (
          <span className="text-xs font-bold text-green-400 animate-pulse flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            AVAILABLE
          </span>
        )}
      </div>
      <p className="text-sm text-gray-300">{description}</p>
      {!isLocked && (
        <div className="mt-4 flex justify-end">
          <span className="text-purple-300 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
            ENTER <span className="text-lg">→</span>
          </span>
        </div>
      )}
    </div>
  );
}