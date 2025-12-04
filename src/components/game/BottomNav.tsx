import { Home, Trophy, User, Settings, Gift } from "lucide-react";

interface BottomNavProps {
  currentScreen: string;
  setScreen: (screen: string) => void;
}

export default function BottomNav({ currentScreen, setScreen }: BottomNavProps) {
  const navItems = [
    { id: "home", label: "Inicio", icon: Home },
    { id: "rewards", label: "Premios", icon: Gift },
    { id: "profile", label: "Perfil", icon: User },
    { id: "ranking", label: "Rank", icon: Trophy },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#16132d]/95 backdrop-blur-md border-t border-purple-500/20 z-50 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-3xl mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id)}
              className={`
                flex flex-col items-center justify-center w-full h-full space-y-1
                transition-all duration-200
                ${isActive ? "text-purple-400" : "text-gray-500 hover:text-gray-300"}
              `}
            >
              <Icon 
                className={`w-6 h-6 transition-transform ${isActive ? "scale-110" : "scale-100"}`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className="text-[10px] font-medium tracking-wide">
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-0 w-1/2 h-0.5 bg-purple-500 rounded-t-full shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}