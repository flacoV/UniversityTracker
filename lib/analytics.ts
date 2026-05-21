import type { AcademicTask, Exam, Grade, StudyPlan, Subject } from "@/types/academic";
import { daysUntil } from "@/lib/utils";

export function studyPlanProgress(plan: StudyPlan) {
  if (plan.topics.length === 0) return 0;
  return Math.round((plan.topics.filter((topic) => topic.completed).length / plan.topics.length) * 100);
}

export function weightedAverage(grades: Grade[]) {
  const totalWeight = grades.reduce((sum, grade) => sum + grade.weight, 0);
  if (!totalWeight) return 0;
  return Number((grades.reduce((sum, grade) => sum + grade.value * grade.weight, 0) / totalWeight).toFixed(1));
}

export function averageForSubject(subjectId: string, grades: Grade[]) {
  return weightedAverage(grades.filter((grade) => grade.subjectId === subjectId));
}

export function buildMetrics(subjects: Subject[], tasks: AcademicTask[], exams: Exam[], grades: Grade[], plans: StudyPlan[]) {
  const completedTasks = tasks.filter((task) => task.status === "completed").length;
  const pendingTasks = tasks.filter((task) => task.status !== "completed").length;
  const upcomingExams = exams.filter((exam) => exam.status === "upcoming" && daysUntil(exam.date) >= 0).length;
  const avgGrade = weightedAverage(grades);
  const subjectProgress = subjects.length ? Math.round(subjects.reduce((sum, subject) => sum + subject.progress, 0) / subjects.length) : 0;
  const planProgress = plans.length ? Math.round(plans.reduce((sum, plan) => sum + studyPlanProgress(plan), 0) / plans.length) : 0;

  return {
    totalSubjects: subjects.length,
    completedTasks,
    pendingTasks,
    upcomingExams,
    avgGrade,
    studyProgress: Math.round((subjectProgress + planProgress) / 2)
  };
}

export function taskPriorityDistribution(tasks: AcademicTask[]) {
  const labels = {
    low: "Baja",
    medium: "Media",
    high: "Alta",
    urgent: "Urgente"
  } as const;

  return (["low", "medium", "high", "urgent"] as const).map((priority) => ({
    name: labels[priority],
    value: tasks.filter((task) => task.priority === priority).length
  }));
}

export function subjectProgressData(subjects: Subject[]) {
  return subjects.map((subject) => ({ name: subject.name, progress: subject.progress, grade: subject.averageGrade }));
}

export function gradeEvolutionData(grades: Grade[], subjects: Subject[]) {
  return [...grades]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((grade) => ({
      date: new Intl.DateTimeFormat("es-AR", { month: "short", day: "numeric" }).format(new Date(grade.date)),
      grade: grade.value,
      subject: subjects.find((subject) => subject.id === grade.subjectId)?.name ?? "Sin materia"
    }));
}

export function weeklyProductivityData(tasks: AcademicTask[]) {
  const labels = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  return labels.map((day, index) => ({
    day,
    completed: Math.max(0, tasks.filter((task) => task.status === "completed").length - Math.abs(3 - index))
  }));
}
