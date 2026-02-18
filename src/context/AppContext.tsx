import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { AppConfig, Lesson, User } from "@/lib/mockData";
import { getConfig, getCurrentUser, getLessons } from "@/lib/api";

interface AppState {
  user: User | null;
  config: AppConfig | null;
  lessons: Lesson[];
  isLoading: boolean;
  error: string | null;
  isPremium: boolean;
  learnedWordsCount: number;
  completedLessonsCount: number;
  totalLessons: number;
  progressPercent: number;
  currentLesson: Lesson | null;
  refreshLessons: () => Promise<void>;
  setLessons: (lessons: Lesson[]) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [cfg, usr, lessonList] = await Promise.all([
        getConfig(),
        getCurrentUser(),
        getLessons(),
      ]);
      setConfig(cfg);
      setUser(usr);
      setLessons(lessonList);
    } catch (e) {
      setError("Error al cargar los datos. Por favor intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  const refreshLessons = async () => {
    try {
      const lessonList = await getLessons();
      setLessons(lessonList);
    } catch {
      // silent
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Derived state
  const completedLessons = lessons.filter((l) => l.status === "completed");
  const completedLessonsCount = completedLessons.length;
  const totalLessons = lessons.length;
  const progressPercent =
    totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;

  const learnedWordsCount = completedLessons.reduce(
    (acc, l) => acc + l.newWords.length,
    0
  );

  const currentLesson = lessons.find((l) => l.status === "current") || null;

  const isPremium = user?.isPremium ?? false;

  const value: AppState = {
    user,
    config,
    lessons,
    isLoading,
    error,
    isPremium,
    learnedWordsCount,
    completedLessonsCount,
    totalLessons,
    progressPercent,
    currentLesson,
    refreshLessons,
    setLessons,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
