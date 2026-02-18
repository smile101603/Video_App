import { X, CheckCircle2, Circle, Lock, ChevronRight, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Lesson, LessonStatus } from "@/lib/mockData";
import { useNavigate } from "react-router-dom";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

function LessonStatusIcon({ status }: { status: LessonStatus }) {
  if (status === "completed") return <CheckCircle2 size={18} className="text-success shrink-0" />;
  if (status === "current") return <ChevronRight size={18} className="text-primary shrink-0" />;
  return <Lock size={16} className="text-muted-foreground shrink-0" />;
}

function LessonStatusChip({ status }: { status: LessonStatus }) {
  if (status === "completed")
    return (
      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-success/10 text-success">
        Completada
      </span>
    );
  if (status === "current")
    return (
      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
        Actual
      </span>
    );
  return (
    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
      Bloqueada
    </span>
  );
}

export function Drawer({ isOpen, onClose }: DrawerProps) {
  const { lessons, progressPercent, isPremium, user } = useApp();
  const navigate = useNavigate();

  const handleLessonClick = (lesson: Lesson) => {
    if (lesson.status === "blocked") return;
    onClose();
    navigate(`/lesson/${lesson.id}`);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div
        className={`fixed left-0 top-0 bottom-0 z-50 w-80 max-w-[85vw] bg-card flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ boxShadow: "4px 0 24px hsl(220 30% 20% / 0.15)" }}
      >
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Progreso general
            </p>
            <p className="text-2xl font-bold text-foreground">{progressPercent}%</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={isPremium ? "badge-premium" : "badge-free"}>
              {isPremium ? "Premium" : "Gratis"}
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-muted transition-colors"
            >
              <X size={20} className="text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="px-4 pt-3 pb-1">
          <div className="progress-bar-track h-2">
            <div className="progress-bar-fill h-2" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        {/* User info */}
        {user && (
          <div className="px-4 py-2 text-sm text-muted-foreground">
            {user.name}
          </div>
        )}

        {/* Lesson list */}
        <div className="flex-1 overflow-y-auto py-2">
          <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Lecciones
          </p>
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => handleLessonClick(lesson)}
              disabled={lesson.status === "blocked"}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${
                lesson.status === "blocked"
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-muted cursor-pointer"
              } ${lesson.status === "current" ? "bg-primary/5" : ""}`}
            >
              <LessonStatusIcon status={lesson.status} />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-0.5">
                  Lección {lesson.orderIndex}
                </p>
                <p
                  className={`text-sm font-semibold truncate ${
                    lesson.status === "blocked" ? "text-muted-foreground" : "text-foreground"
                  }`}
                >
                  {lesson.title}
                </p>
              </div>
              <LessonStatusChip status={lesson.status} />
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-2">
          <button
            onClick={() => { onClose(); navigate("/reviews"); }}
            className="w-full flex items-center gap-2 py-2.5 px-3 rounded-xl hover:bg-muted transition-colors text-sm font-semibold text-foreground"
          >
            <RotateCcw size={16} className="text-primary" />
            Revisiones (SRS)
          </button>
          {!isPremium && (
            <button
              onClick={() => { onClose(); navigate("/paywall"); }}
              className="w-full btn-primary text-sm py-2.5"
            >
              ✨ Desbloquear Premium
            </button>
          )}
        </div>
      </div>
    </>
  );
}
