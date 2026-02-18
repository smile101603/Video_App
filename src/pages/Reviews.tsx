import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { getAvailableRevisions, completeRevision } from "@/lib/api";
import { Revision } from "@/lib/mockData";
import { SkeletonCard } from "@/components/Skeletons";
import { ErrorState } from "@/components/ErrorState";
import {
  RotateCcw,
  Play,
  CheckCircle,
  ChevronLeft,
  Loader2,
  BookOpen,
} from "lucide-react";
import { toast } from "sonner";
import LessonPlayer from "./LessonPlayer";

export default function Reviews() {
  const [revisions, setRevisions] = useState<Revision[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeRevision, setActiveRevision] = useState<Revision | null>(null);
  const [completing, setCompleting] = useState<string | null>(null);

  const loadRevisions = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAvailableRevisions();
      setRevisions(data);
    } catch {
      setError("Error al cargar las revisiones.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRevisions();
  }, []);

  const handleComplete = async (rev: Revision) => {
    setCompleting(rev.id);
    try {
      await completeRevision(rev.id);
      setRevisions((prev) => prev.filter((r) => r.id !== rev.id));
      setActiveRevision(null);
      toast.success("¡Revisión completada! 🎯");
    } catch {
      toast.error("Error al completar la revisión.");
    } finally {
      setCompleting(null);
    }
  };

  const dayLabel = (dayOffset: number) => `Día ${dayOffset}`;

  // If a revision is active, show the player
  if (activeRevision) {
    return (
      <Layout>
        <div className="px-4 py-4">
          <button
            onClick={() => setActiveRevision(null)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ChevronLeft size={16} />
            Volver a revisiones
          </button>
        </div>
        {/* Inline revision player */}
        <div className="px-4 pb-8">
          <RevisionPlayerInline
            revision={activeRevision}
            onComplete={() => handleComplete(activeRevision)}
            onBack={() => setActiveRevision(null)}
          />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="px-4 py-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
            <RotateCcw size={20} className="text-warning" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-foreground">Revisiones</h1>
            <p className="text-xs text-muted-foreground">
              Repaso espaciado (SRS) para recordar mejor
            </p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => <SkeletonCard key={i} />)}
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={loadRevisions} />
        ) : revisions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-success/10 flex items-center justify-center mb-4">
              <CheckCircle size={32} className="text-success" />
            </div>
            <h2 className="text-base font-bold text-foreground mb-1">
              ¡Todo al día!
            </h2>
            <p className="text-sm text-muted-foreground max-w-xs">
              No tienes revisiones pendientes. Las nuevas aparecerán automáticamente cuando llegue el momento.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {revisions.map((rev) => (
              <div
                key={rev.id}
                className="bg-card rounded-2xl p-4 border border-border"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <BookOpen size={18} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-warning/10 text-warning border border-warning/20">
                        {dayLabel(rev.dayOffset)}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-foreground truncate">
                      {rev.lessonTitle}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Revisión de repaso espaciado
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveRevision(rev)}
                  disabled={completing === rev.id}
                  className="btn-primary w-full flex items-center justify-center gap-2 mt-3 py-3 text-sm"
                >
                  {completing === rev.id ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Play size={15} />
                  )}
                  Revisar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

// Inline revision player component (no step system)
function RevisionPlayerInline({
  revision,
  onComplete,
  onBack,
}: {
  revision: Revision;
  onComplete: () => void;
  onBack: () => void;
}) {
  return (
    <div className="animate-fade-in space-y-4">
      <div>
        <p className="text-xs text-muted-foreground font-medium mb-1">
          Revisión · Día {revision.dayOffset}
        </p>
        <h2 className="text-xl font-extrabold text-foreground">{revision.lessonTitle}</h2>
      </div>

      {/* Video placeholder */}
      <div className="video-container" style={{ background: "hsl(222 47% 8%)" }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <Play size={32} className="text-primary ml-1" />
          </div>
          <p className="text-muted-foreground text-sm">Video ID: {revision.videoId}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="btn-ghost flex items-center gap-1.5 text-sm">
          <ChevronLeft size={16} />
          Atrás
        </button>
        <button
          onClick={onComplete}
          className="btn-success flex-1 flex items-center justify-center gap-2"
        >
          <CheckCircle size={18} />
          Marcar como revisado
        </button>
      </div>
    </div>
  );
}
