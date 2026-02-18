// API client layer — currently mocked with local data.
// Replace implementations with real fetch() calls when backend is ready.

import {
  MOCK_CONFIG,
  MOCK_LESSONS,
  MOCK_REVISIONS,
  MOCK_USER,
  AppConfig,
  Lesson,
  Revision,
  User,
} from "./mockData";

// Simulate network delay
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

// ========== Config ==========
export async function getConfig(): Promise<AppConfig> {
  await delay(200);
  return { ...MOCK_CONFIG };
}

// ========== Auth ==========
export async function getCurrentUser(): Promise<User> {
  await delay(200);
  return { ...MOCK_USER };
}

// ========== Lessons ==========
export async function getLessons(): Promise<Lesson[]> {
  await delay(400);
  return MOCK_LESSONS.map((l) => ({ ...l }));
}

export async function getLesson(id: string): Promise<Lesson | null> {
  await delay(300);
  const lesson = MOCK_LESSONS.find((l) => l.id === id);
  return lesson ? { ...lesson } : null;
}

/**
 * Advance lesson step. Backend validates that from_step matches current stored state.
 * Returns the new step number.
 */
export async function advanceLessonStep(
  id: string,
  from_step: number
): Promise<{ newStep: number }> {
  await delay(300);
  const lesson = MOCK_LESSONS.find((l) => l.id === id);
  if (!lesson) throw new Error("Lección no encontrada");
  if (lesson.currentStep !== from_step) {
    throw new Error(`Paso inválido: esperado ${lesson.currentStep}, recibido ${from_step}`);
  }
  const newStep = Math.min(from_step + 1, 3) as 1 | 2 | 3;
  lesson.currentStep = newStep;
  return { newStep };
}

/**
 * Complete lesson — marks lesson as completed and unlocks next.
 */
export async function completeLesson(id: string): Promise<void> {
  await delay(400);
  const idx = MOCK_LESSONS.findIndex((l) => l.id === id);
  if (idx === -1) throw new Error("Lección no encontrada");

  MOCK_LESSONS[idx].status = "completed";
  MOCK_LESSONS[idx].completedAt = new Date().toISOString();
  MOCK_LESSONS[idx].currentStep = 3;

  // Unlock next lesson
  if (idx + 1 < MOCK_LESSONS.length) {
    MOCK_LESSONS[idx + 1].status = "current";
    if (!MOCK_LESSONS[idx + 1].currentStep) {
      MOCK_LESSONS[idx + 1].currentStep = 1;
    }
  }
}

// ========== Revisions (SRS) ==========
export async function getAvailableRevisions(): Promise<Revision[]> {
  await delay(350);
  const now = new Date();
  return MOCK_REVISIONS.filter((r) => {
    const available = new Date(r.available_at) <= now;
    const notDone = !r.completed_at;
    return available && notDone;
  }).map((r) => ({ ...r }));
}

export async function completeRevision(queueId: string): Promise<void> {
  await delay(300);
  const rev = MOCK_REVISIONS.find((r) => r.id === queueId);
  if (rev) {
    rev.completed_at = new Date().toISOString();
  }
}

// ========== Replay counter ==========
export async function incrementReplay(
  lessonId: string,
  countDelta: number
): Promise<void> {
  await delay(100);
  // In production: POST /api/lessons/:id/replay { delta: countDelta }
  console.log(`[API] incrementReplay: lesson=${lessonId}, delta=${countDelta}`);
}

// ========== Payments ==========
export async function createCheckoutSession(): Promise<{ url: string }> {
  await delay(500);
  // In production: POST /api/checkout → returns Stripe checkout URL
  return { url: "#stripe-checkout" };
}
