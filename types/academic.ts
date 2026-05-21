export type Priority = "low" | "medium" | "high" | "urgent";
export type TaskStatus = "pending" | "in-progress" | "completed";
export type ExamStatus = "upcoming" | "completed" | "missed";
export type ExamType = "partial" | "final" | "oral" | "practical-work" | "assignment" | "other";
export type GradeType = "exam" | "practical-work" | "oral" | "final" | "assignment";
export type ThemeMode = "light" | "dark" | "system";

export interface Subject {
  id: string;
  name: string;
  professor: string;
  schedule: string;
  averageGrade: number;
  progress: number;
  notes: string;
  syllabus: string[];
  color: string;
  icon: string;
  createdAt: string;
  updatedAt: string;
}

export interface AcademicTask {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
  tags: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Exam {
  id: string;
  title: string;
  subjectId: string;
  date: string;
  type: ExamType;
  status: ExamStatus;
  grade?: number;
  notes: string;
  topics: string[];
}

export interface StudyTopic {
  id: string;
  title: string;
  completed: boolean;
}

export interface StudyPlan {
  id: string;
  title: string;
  subjectId: string;
  startDate: string;
  endDate: string;
  topics: StudyTopic[];
  goals: string;
}

export interface Grade {
  id: string;
  subjectId: string;
  title: string;
  type: GradeType;
  value: number;
  weight: number;
  date: string;
}

export interface UserSettings {
  theme: ThemeMode;
  name: string;
  degree: string;
  defaultPriority: Priority;
  weeklyStudyGoal: number;
}
