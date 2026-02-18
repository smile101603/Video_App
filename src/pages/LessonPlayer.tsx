import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { StepDots } from "@/components/StepDots";
import { useApp } from "@/context/AppContext";
import {
  getLesson,
  advanceLessonStep,
  completeLesson,
  incrementReplay,
} from "@/lib/api";
import { Lesson } from "@/lib/mockData";
import {
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

const STEP_LABELS = ["ES", "EN", "Sin"];
const STEP_NAMES = [
  "Subtítulos en Español",
  "Subtítulos en Inglés",
  "Sin Subtítulos",
];
const STEP_COLORS = [
  "bg-blue-50 text-blue-700 border-blue-200",
  "bg-green-50 text-green-700 border-green-200",
  "bg-purple-50 text-purple-700 border-purple-200",
];

interface LessonPlayerProps {
  isRevision?: boolean;
  revisionTitle?: string;
  revisionDayLabel?: string;
  onRevisionComplete?: () => void;
}

export default function LessonPlayer({
  isRevision = false,
  revisionTitle,
  revisionDayLabel,
  onRevisionComplete,
}: LessonPlayerProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { refreshLessons, config, lessons } = useApp();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [advancing, setAdvancing] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Replay counter (local buffer, flushed on leave/complete)
  const replayCountRef = useRef(0);

  const flushReplay = useCallback(async () => {
    if (replayCountRef.current > 0 && id) {
      const delta = replayCountRef.current;
      replayCountRef.current = 0;
      await incrementReplay(id, delta).catch(() => {});
    }
  }, [id]);

  // Flush on unmount / page hide
  useEffect(() => {
    const handleBeforeUnload = () => { flushReplay(); };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      flushReplay();
    };
  }, [flushReplay]);

  useEffect(() => {
    if (!id) return;

    // Access control: check lesson status
    const lessonFromCtx = lessons.find((l) => l.id === id);
    if (lessonFromCtx) {
      if (lessonFromCtx.status === "blocked") {
        const freeLimitReached =
          config &&
          lessonFromCtx.orderIndex > config.freeLessonsLimit;
        if (freeLimitReached) {
          navigate("/paywall", { replace: true });
          return;
        }
        toast.error("Completa la lección anterior para desbloquear esta.");
        navigate("/", { replace: true });
        return;
      }
    }

    (async () => {
      setLoading(true);
      try {
        const data = await getLesson(id);
        if (!data) {
          setError("Lección no encontrada.");
          return;
        }
        setLesson(data);
        // Restore step from lesson data (1 if not set)
        setCurrentStep(data.currentStep ?? 1);
      } catch {
        setError("Error al cargar la lección.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleAdvance = async () => {
    if (!lesson || !id) return;
    if (advancing) return;

    if (currentStep < 3) {
      setAdvancing(true);
      try {
        const { newStep } = await advanceLessonStep(id, currentStep);
        setCurrentStep(newStep);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Error al avanzar.";
        toast.error(msg);
      } finally {
        setAdvancing(false);
      }
    }
  };

  const handleComplete = async () => {
    if (!id || completing) return;
    setCompleting(true);
    await flushReplay();
    try {
      await completeLesson(id);
      await refreshLessons();
      toast.success("¡Bien hecho! Lección completada 🎉");
      navigate("/");
    } catch {
      toast.error("Error al completar la lección.");
    } finally {
      setCompleting(false);
    }
  };

  const handleReplay = () => {
    replayCountRef.current += 1;
    toast.info("Repetición registrada", { duration: 1000 });
  };

  const handleBack = async () => {
    await flushReplay();
    navigate(-1);
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <Loader2 size={32} className="text-primary animate-spin" />
          <p className="text-muted-foreground text-sm">Cargando lección…</p>
        </div>
      </Layout>
    );
  }

  if (error || !lesson) {
    return (
      <Layout>
        <div className="px-4 py-10 text-center">
          <p className="text-foreground font-semibold mb-2">Error</p>
          <p className="text-muted-foreground text-sm mb-5">{error ?? "Lección no disponible."}</p>
          <button className="btn-primary" onClick={() => navigate("/")}>
            Ir al inicio
          </button>
        </div>
      </Layout>
    );
  }

  const isLastStep = currentStep === 3;
  const displayTitle = isRevision
    ? revisionTitle ?? lesson.title
    : lesson.title;

  return (
    <Layout>
      <div className="px-4 py-4 animate-fade-in">
        {/* Header: title + step dots */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0 pr-3">
            <p className="text-xs text-muted-foreground font-medium mb-1">
              {isRevision
                ? `Revisión · ${revisionDayLabel ?? ""}`
                : `Lección ${lesson.orderIndex}`}
            </p>
            <h1 className="text-xl font-extrabold text-foreground leading-tight">
              {displayTitle}
            </h1>
          </div>
          {!isRevision && (
            <div className="shrink-0 pt-1">
              <StepDots totalSteps={3} currentStep={currentStep} labels={STEP_LABELS} />
            </div>
          )}
        </div>

        {/* Subtitle mode badge */}
        {!isRevision && (
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold mb-4 ${STEP_COLORS[currentStep - 1]}`}>
            <span>{STEP_NAMES[currentStep - 1]}</span>
          </div>
        )}

        {/* Video container */}
        <div className="video-container mb-4" style={{ background: "hsl(222 47% 8%)" }}>
          {/* Placeholder video UI */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Play size={32} className="text-primary ml-1" />
            </div>
            <div className="text-center px-4">
              <p className="text-muted-foreground text-sm font-medium">Video ID: {lesson.videoId}</p>
              {!isRevision && (
                <p className="text-muted-foreground text-xs mt-1 opacity-70">
                  Modo: {STEP_NAMES[currentStep - 1]}
                </p>
              )}
            </div>
          </div>

          {/* Subtitle mode indicator overlay */}
          {!isRevision && (
            <div className="absolute top-3 right-3">
              <span
                className="text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm"
                style={{ background: "hsl(0 0% 0% / 0.6)", color: "hsl(0 0% 100%)" }}
              >
                {currentStep === 1 && "LEGENDA: ESPAÑOL"}
                {currentStep === 2 && "LEGENDA: INGLÉS"}
                {currentStep === 3 && "LEGENDA: DESLIGADA"}
              </span>
            </div>
          )}
        </div>

        {/* Word count info */}
        {!isRevision && (
          <div className="bg-primary/5 rounded-xl px-4 py-3 mb-4 border border-primary/10">
            <p className="text-xs text-muted-foreground">
              Esta lección agrega{" "}
              <span className="font-bold text-primary">{lesson.newWords.length} palabras nuevas</span>{" "}
              a tu vocabulario
            </p>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="btn-ghost flex items-center gap-1.5 text-sm"
          >
            <ChevronLeft size={16} />
            Atrás
          </button>

          {isRevision ? (
            <button
              onClick={onRevisionComplete}
              className="btn-success flex-1 flex items-center justify-center gap-2"
            >
              <CheckCircle size={18} />
              Marcar como revisado
            </button>
          ) : isLastStep ? (
            <button
              onClick={handleComplete}
              disabled={completing}
              className="btn-success flex-1 flex items-center justify-center gap-2"
            >
              {completing ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <CheckCircle size={18} />
              )}
              Completar lección
            </button>
          ) : (
            <button
              onClick={handleAdvance}
              disabled={advancing}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {advancing ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  Siguiente
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          )}
        </div>

        {/* Replay button */}
        <button
          onClick={handleReplay}
          className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border hover:bg-muted transition-colors text-sm font-semibold text-muted-foreground"
        >
          <RotateCcw size={15} />
          Repetir
        </button>

        {/* New words list */}
        {!isRevision && lesson.newWords.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-bold text-foreground mb-2">
              Palabras nuevas ({lesson.newWords.length})
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {lesson.newWords.map((w) => (
                <div
                  key={w.id}
                  className="bg-card rounded-xl px-3 py-2.5 border border-border"
                >
                  <p className="text-sm font-semibold text-foreground">{w.word}</p>
                  <p className="text-xs text-muted-foreground">{w.translation}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
