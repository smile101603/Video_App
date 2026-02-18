// Mock data and types for the English learning app

export interface AppConfig {
  freeLessonsLimit: number;
  targetWords: number;
  srsDayOffsets: number[];
  appName: string;
}

export interface Word {
  id: string;
  word: string;
  translation: string;
}

export type LessonStatus = "completed" | "current" | "blocked";

export interface Lesson {
  id: string;
  orderIndex: number;
  title: string;
  titleEn: string;
  status: LessonStatus;
  videoId: string;
  newWords: Word[];
  completedAt?: string;
  currentStep?: number; // 1 | 2 | 3
}

export interface Revision {
  id: string;
  lessonId: string;
  lessonTitle: string;
  dayOffset: number;
  available_at: string;
  completed_at?: string;
  videoId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isPremium: boolean;
}

// ========== MOCK DATA ==========

export const MOCK_CONFIG: AppConfig = {
  freeLessonsLimit: 50,
  targetWords: 4000,
  srsDayOffsets: [3, 7, 14],
  appName: "LinguaClip",
};

const now = new Date();
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();

export const MOCK_LESSONS: Lesson[] = [
  {
    id: "L1",
    orderIndex: 1,
    title: "Mi Casa y Muebles",
    titleEn: "My House & Furniture",
    status: "completed",
    videoId: "V_L1",
    completedAt: daysAgo(15),
    currentStep: 3,
    newWords: [
      { id: "w1", word: "house", translation: "casa" },
      { id: "w2", word: "furniture", translation: "mueble" },
      { id: "w3", word: "bedroom", translation: "dormitorio" },
      { id: "w4", word: "kitchen", translation: "cocina" },
      { id: "w5", word: "living room", translation: "sala de estar" },
      { id: "w6", word: "table", translation: "mesa" },
      { id: "w7", word: "chair", translation: "silla" },
      { id: "w8", word: "window", translation: "ventana" },
    ],
  },
  {
    id: "L2",
    orderIndex: 2,
    title: "Rutina Matutina",
    titleEn: "Morning Routine",
    status: "completed",
    videoId: "V_L2",
    completedAt: daysAgo(10),
    currentStep: 3,
    newWords: [
      { id: "w9", word: "wake up", translation: "despertarse" },
      { id: "w10", word: "shower", translation: "ducha" },
      { id: "w11", word: "breakfast", translation: "desayuno" },
      { id: "w12", word: "coffee", translation: "café" },
      { id: "w13", word: "toothbrush", translation: "cepillo de dientes" },
      { id: "w14", word: "mirror", translation: "espejo" },
    ],
  },
  {
    id: "L3",
    orderIndex: 3,
    title: "En la Oficina",
    titleEn: "Office Essentials",
    status: "current",
    videoId: "V_L3",
    currentStep: 1,
    newWords: [
      { id: "w15", word: "meeting", translation: "reunión" },
      { id: "w16", word: "deadline", translation: "plazo" },
      { id: "w17", word: "colleague", translation: "colega" },
      { id: "w18", word: "project", translation: "proyecto" },
      { id: "w19", word: "presentation", translation: "presentación" },
      { id: "w20", word: "email", translation: "correo electrónico" },
      { id: "w21", word: "schedule", translation: "horario" },
      { id: "w22", word: "report", translation: "informe" },
      { id: "w23", word: "manager", translation: "gerente" },
      { id: "w24", word: "team", translation: "equipo" },
    ],
  },
  {
    id: "L4",
    orderIndex: 4,
    title: "Ir de Compras",
    titleEn: "Shopping Day",
    status: "blocked",
    videoId: "V_L4",
    currentStep: 1,
    newWords: [
      { id: "w25", word: "supermarket", translation: "supermercado" },
      { id: "w26", word: "receipt", translation: "recibo" },
      { id: "w27", word: "discount", translation: "descuento" },
    ],
  },
  {
    id: "L5",
    orderIndex: 5,
    title: "En el Restaurante",
    titleEn: "At the Restaurant",
    status: "blocked",
    videoId: "V_L5",
    currentStep: 1,
    newWords: [
      { id: "w28", word: "menu", translation: "menú" },
      { id: "w29", word: "waiter", translation: "mesero" },
      { id: "w30", word: "appetizer", translation: "aperitivo" },
    ],
  },
  {
    id: "L6",
    orderIndex: 6,
    title: "Transporte y Viajes",
    titleEn: "Transport & Travel",
    status: "blocked",
    videoId: "V_L6",
    currentStep: 1,
    newWords: [{ id: "w31", word: "airport", translation: "aeropuerto" }],
  },
  {
    id: "L7",
    orderIndex: 7,
    title: "Salud y Bienestar",
    titleEn: "Health & Wellness",
    status: "blocked",
    videoId: "V_L7",
    currentStep: 1,
    newWords: [{ id: "w32", word: "doctor", translation: "médico" }],
  },
  {
    id: "L8",
    orderIndex: 8,
    title: "Tiempo Libre",
    titleEn: "Free Time & Hobbies",
    status: "blocked",
    videoId: "V_L8",
    currentStep: 1,
    newWords: [{ id: "w33", word: "hobby", translation: "pasatiempo" }],
  },
];

export const MOCK_REVISIONS: Revision[] = [
  {
    id: "R1",
    lessonId: "L1",
    lessonTitle: "Mi Casa y Muebles",
    dayOffset: 14,
    available_at: daysAgo(2),
    videoId: "V_R1",
  },
  {
    id: "R2",
    lessonId: "L2",
    lessonTitle: "Rutina Matutina",
    dayOffset: 7,
    available_at: daysAgo(1),
    videoId: "V_R2",
  },
];

export const MOCK_USER: User = {
  id: "U1",
  name: "María García",
  email: "maria@example.com",
  isPremium: false,
};
