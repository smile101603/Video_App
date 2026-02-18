import { useApp } from "@/context/AppContext";
import { Layout } from "@/components/Layout";
import { ProgressBar } from "@/components/ProgressBar";
import { SkeletonProgressCard, SkeletonCard } from "@/components/Skeletons";
import { ErrorState } from "@/components/ErrorState";
import { useNavigate } from "react-router-dom";
import { Play, BookOpen, CheckCircle2, ChevronRight, Lock, RotateCcw } from "lucide-react";
import { Lesson, LessonStatus } from "@/lib/mockData";
import { getLessons } from "@/lib/api";

function LessonRow({
  lesson,
  onClick,
}: {
  lesson: Lesson;
  onClick: (l: Lesson) => void;
}) {
  const isClickable = lesson.status !== "blocked";
  const statusColors: Record<LessonStatus, string> = {
    completed: "bg-success/10 text-success",
    current: "bg-primary/10 text-primary",
    blocked: "bg-muted text-muted-foreground",
  };
  const statusLabels: Record<LessonStatus, string> = {
    completed: "Completada",
    current: "Actual",
    blocked: "Bloqueada",
  };

  return (
    <button
      onClick={() => isClickable && onClick(lesson)}
      disabled={!isClickable}
      className={`lesson-card w-full text-left transition-all ${
        lesson.status === "current"
          ? "border-2 border-primary/30 bg-primary/5"
          : "border border-border"
      } ${!isClickable ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
    >
      {/* Index circle */}
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold ${
          lesson.status === "completed"
            ? "bg-success/10 text-success"
            : lesson.status === "current"
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {lesson.status === "completed" ? (
          <CheckCircle2 size={18} />
        ) : lesson.status === "blocked" ? (
          <Lock size={15} />
        ) : (
          lesson.orderIndex
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-muted-foreground font-medium mb-0.5">
          Lección {lesson.orderIndex}
        </p>
        <p className="text-sm font-bold text-foreground truncate">{lesson.title}</p>
        <p className="text-xs text-muted-foreground">{lesson.newWords.length} palabras nuevas</p>
      </div>

      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusColors[lesson.status]}`}>
          {statusLabels[lesson.status]}
        </span>
        {isClickable && <ChevronRight size={14} className="text-muted-foreground" />}
      </div>
    </button>
  );
}

export default function Home() {
  const {
    lessons,
    isLoading,
    error,
    progressPercent,
    learnedWordsCount,
    config,
    currentLesson,
    completedLessonsCount,
    totalLessons,
    setLessons,
  } = useApp();
  const navigate = useNavigate();

  const handleRetry = async () => {
    try {
      const ls = await getLessons();
      setLessons(ls);
    } catch {}
  };

  const handleLessonClick = (lesson: Lesson) => {
    if (lesson.status === "blocked") return;
    navigate(`/lesson/${lesson.id}`);
  };

  const targetWords = config?.targetWords ?? 4000;
  const vocabPercent = Math.min(100, (learnedWordsCount / targetWords) * 100);

  return (
    <Layout>
      <div className="px-4 py-5 space-y-5 animate-fade-in">
        {/* Header greeting */}
        <div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">
            Tu progreso
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Sigue aprendiendo inglés cada día
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            <SkeletonProgressCard />
            <SkeletonProgressCard />
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={handleRetry} />
        ) : (
          <>
            {/* Progress cards */}
            <div className="space-y-3">
              {/* Lesson progress */}
              <div className="bg-card rounded-2xl p-5 border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Play size={14} className="text-primary" />
                    </div>
                    <span className="text-sm font-semibold text-foreground">Lecciones</span>
                  </div>
                  <span className="text-sm font-bold text-primary">
                    {completedLessonsCount} / {totalLessons}
                  </span>
                </div>
                <ProgressBar value={progressPercent} height="md" showPercent />
              </div>

              {/* Vocabulary progress */}
              <div className="bg-card rounded-2xl p-5 border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                      <BookOpen size={14} className="text-success" />
                    </div>
                    <span className="text-sm font-semibold text-foreground">Vocabulario aprendido</span>
                  </div>
                  <span className="text-sm font-bold text-success">
                    {learnedWordsCount} / {targetWords.toLocaleString()}
                  </span>
                </div>
                <div className="progress-bar-track h-2.5">
                  <div
                    className="h-2.5 rounded-full transition-all duration-500"
                    style={{
                      width: `${vocabPercent}%`,
                      background: "linear-gradient(135deg, hsl(142 71% 40%), hsl(142 71% 32%))",
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">
                  {learnedWordsCount.toLocaleString()} palabras · Meta: {targetWords.toLocaleString()} palabras
                </p>
              </div>
            </div>

            {/* Continue button */}
            {currentLesson && (
              <button
                onClick={() => navigate(`/lesson/${currentLesson.id}`)}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
              >
                <Play size={18} />
                Continuar — {currentLesson.title}
              </button>
            )}

            {/* Reviews shortcut */}
            <button
              onClick={() => navigate("/reviews")}
              className="w-full flex items-center gap-3 bg-card rounded-2xl p-4 border border-border hover:border-primary/30 transition-colors text-left"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center shrink-0">
                <RotateCcw size={18} className="text-warning" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-foreground">Revisiones disponibles</p>
                <p className="text-xs text-muted-foreground">Refuerza lo que aprendiste</p>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </button>

            {/* Lessons list */}
            <div>
              <h2 className="text-base font-bold text-foreground mb-3">Todas las lecciones</h2>
              <div className="space-y-2">
                {lessons.map((lesson) => (
                  <LessonRow
                    key={lesson.id}
                    lesson={lesson}
                    onClick={handleLessonClick}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
