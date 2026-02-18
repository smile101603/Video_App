import { Menu, BookOpen, Star } from "lucide-react";

interface TopBarProps {
  onMenuClick: () => void;
  appName: string;
  isPremium: boolean;
}

export function TopBar({ onMenuClick, appName, isPremium }: TopBarProps) {
  return (
    <div className="top-bar">
      <button
        onClick={onMenuClick}
        className="p-2 -ml-1 rounded-xl hover:bg-muted transition-colors"
        aria-label="Abrir menú"
      >
        <Menu size={22} className="text-foreground" />
      </button>

      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <BookOpen size={15} className="text-primary-foreground" />
        </div>
        <span className="font-bold text-lg tracking-tight text-foreground">
          {appName}
        </span>
      </div>

      <div>
        {isPremium ? (
          <span className="badge-premium flex items-center gap-1">
            <Star size={10} />
            Premium
          </span>
        ) : (
          <span className="badge-free">Gratis</span>
        )}
      </div>
    </div>
  );
}
