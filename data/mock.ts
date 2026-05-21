import type { AcademicTask, Exam, Grade, StudyPlan, Subject, UserSettings } from "@/types/academic";

const now = new Date().toISOString();

export const subjects: Subject[] = [
  {
    id: "subj-constitucional",
    name: "Derecho Constitucional",
    professor: "Dra. Valeria Moreno",
    schedule: "Lun / Mié, 09:00",
    averageGrade: 8.6,
    progress: 72,
    notes: "Reforzar control de constitucionalidad y casos de la Corte Suprema.",
    syllabus: ["Supremacía constitucional", "Control judicial", "Derechos y garantías", "Federalismo", "Amparo"],
    color: "#7c3aed",
    icon: "Scale",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "subj-civil",
    name: "Derecho Civil II",
    professor: "Prof. Martín Quiroga",
    schedule: "Mar / Jue, 14:00",
    averageGrade: 9.1,
    progress: 81,
    notes: "El práctico integrador queda después de obligaciones solidarias.",
    syllabus: ["Obligaciones", "Contratos", "Responsabilidad civil", "Daños", "Prescripción"],
    color: "#16a34a",
    icon: "BookOpen",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "subj-penal",
    name: "Derecho Penal I",
    professor: "Dr. Nicolás Rivas",
    schedule: "Vie, 11:00",
    averageGrade: 7.8,
    progress: 58,
    notes: "Practicar teoría del delito con fallos y casos breves.",
    syllabus: ["Tipicidad", "Antijuridicidad", "Culpabilidad", "Tentativa", "Autoría"],
    color: "#f59e0b",
    icon: "Gavel",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "subj-procesal",
    name: "Derecho Procesal",
    professor: "Prof. Andrés Costa",
    schedule: "Mié, 18:00",
    averageGrade: 8.2,
    progress: 64,
    notes: "Repasar plazos, recursos y estructura de demanda.",
    syllabus: ["Jurisdicción", "Competencia", "Demanda", "Prueba", "Recursos"],
    color: "#2563eb",
    icon: "FileText",
    createdAt: now,
    updatedAt: now
  }
];

export const tasks: AcademicTask[] = [
  {
    id: "task-1",
    title: "Preparar cuadro de garantías constitucionales",
    description: "Comparar artículos, jurisprudencia clave y alcance práctico.",
    subjectId: "subj-constitucional",
    dueDate: "2026-05-23",
    priority: "urgent",
    status: "in-progress",
    tags: ["fallos", "resumen"],
    order: 0,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "task-2",
    title: "Resolver caso de responsabilidad civil",
    description: "Identificar daño, nexo causal, factor de atribución y rubros.",
    subjectId: "subj-civil",
    dueDate: "2026-05-25",
    priority: "high",
    status: "pending",
    tags: ["caso práctico"],
    order: 0,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "task-3",
    title: "Ficha de teoría del delito",
    description: "Ordenar elementos y ejemplos para el parcial oral.",
    subjectId: "subj-penal",
    dueDate: "2026-05-20",
    priority: "medium",
    status: "completed",
    tags: ["oral"],
    order: 0,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "task-4",
    title: "Modelo de demanda y ofrecimiento de prueba",
    description: "Armar plantilla con estructura, hechos, derecho y petitorio.",
    subjectId: "subj-procesal",
    dueDate: "2026-05-29",
    priority: "low",
    status: "pending",
    tags: ["práctica"],
    order: 1,
    createdAt: now,
    updatedAt: now
  }
];

export const exams: Exam[] = [
  {
    id: "exam-1",
    title: "Parcial de Constitucional",
    subjectId: "subj-constitucional",
    date: "2026-05-27",
    type: "partial",
    status: "upcoming",
    notes: "Énfasis en control de constitucionalidad, amparo y federalismo.",
    topics: ["Amparo", "Supremacía", "Fallos clásicos"]
  },
  {
    id: "exam-2",
    title: "Trabajo práctico de Civil",
    subjectId: "subj-civil",
    date: "2026-05-24",
    type: "practical-work",
    status: "upcoming",
    notes: "Entrega con análisis de responsabilidad y cuantificación de daños.",
    topics: ["Daños", "Nexo causal", "Contratos"]
  },
  {
    id: "exam-3",
    title: "Oral de Penal",
    subjectId: "subj-penal",
    date: "2026-05-14",
    type: "oral",
    status: "completed",
    grade: 8,
    notes: "Buena explicación de tipicidad y culpabilidad.",
    topics: ["Tipicidad", "Culpabilidad"]
  }
];

export const studyPlans: StudyPlan[] = [
  {
    id: "plan-1",
    title: "Sprint para parcial de Constitucional",
    subjectId: "subj-constitucional",
    startDate: "2026-05-19",
    endDate: "2026-05-26",
    goals: "Dos bloques por día: doctrina por la mañana y jurisprudencia por la tarde.",
    topics: [
      { id: "topic-1", title: "Repasar control difuso y concentrado", completed: true },
      { id: "topic-2", title: "Fichar fallos sobre amparo", completed: false },
      { id: "topic-3", title: "Practicar preguntas de derechos y garantías", completed: false }
    ]
  },
  {
    id: "plan-2",
    title: "Pulido del práctico de Civil",
    subjectId: "subj-civil",
    startDate: "2026-05-20",
    endDate: "2026-05-27",
    goals: "Cerrar un análisis claro, con hechos, norma aplicable y conclusión.",
    topics: [
      { id: "topic-4", title: "Ordenar hechos relevantes", completed: true },
      { id: "topic-5", title: "Citar artículos del Código Civil y Comercial", completed: true },
      { id: "topic-6", title: "Preparar checklist de entrega", completed: false }
    ]
  }
];

export const grades: Grade[] = [
  { id: "grade-1", subjectId: "subj-constitucional", title: "Control de constitucionalidad", type: "exam", value: 8.5, weight: 1, date: "2026-04-08" },
  { id: "grade-2", subjectId: "subj-constitucional", title: "Trabajo sobre amparo", type: "assignment", value: 8.7, weight: 1, date: "2026-04-24" },
  { id: "grade-3", subjectId: "subj-civil", title: "Caso de obligaciones", type: "practical-work", value: 9.2, weight: 1, date: "2026-04-18" },
  { id: "grade-4", subjectId: "subj-penal", title: "Parcial de teoría del delito", type: "exam", value: 7.8, weight: 1, date: "2026-04-29" },
  { id: "grade-5", subjectId: "subj-procesal", title: "Práctico de demanda", type: "exam", value: 8.2, weight: 1, date: "2026-05-06" }
];

export const settings: UserSettings = {
  theme: "system",
  name: "Estudiante",
  degree: "Abogacía",
  defaultPriority: "medium",
  weeklyStudyGoal: 14
};
