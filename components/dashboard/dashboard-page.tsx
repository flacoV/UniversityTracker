"use client";

import { ArrowUpRight, BookOpen, CalendarClock, CheckCircle2, FileText, Gavel, ListTodo, Scale, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { DashboardCharts } from "@/components/dashboard/charts";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { buildMetrics } from "@/lib/analytics";
import { daysUntil, formatDate } from "@/lib/utils";
import { useAcademicStore } from "@/stores/academic-store";
import type { BadgeVariant } from "@/components/ui/badge";
import type { Priority } from "@/types/academic";

const priorityLabel: Record<Priority, string> = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
  urgent: "Urgente"
};

export function DashboardPage() {
  const { subjects, tasks, exams, grades, studyPlans, settings } = useAcademicStore();
  const metrics = buildMetrics(subjects, tasks, exams, grades, studyPlans);
  const upcoming = exams.filter((exam) => exam.status === "upcoming").sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).slice(0, 3);
  const recentTasks = [...tasks].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()).slice(0, 4);
  const activePlan = studyPlans[0];
  const activePlanProgress = activePlan ? Math.round((activePlan.topics.filter((topic) => topic.completed).length / activePlan.topics.length) * 100) : 0;

  const cards = [
    { label: "Materias activas", value: metrics.totalSubjects, icon: BookOpen, tone: "bg-violet-100 text-violet-700" },
    { label: "Tareas pendientes", value: metrics.pendingTasks, icon: ListTodo, tone: "bg-amber-100 text-amber-700" },
    { label: "Tareas cerradas", value: metrics.completedTasks, icon: CheckCircle2, tone: "bg-emerald-100 text-emerald-700" },
    { label: "Parciales próximos", value: metrics.upcomingExams, icon: CalendarClock, tone: "bg-sky-100 text-sky-700" },
    { label: "Promedio general", value: metrics.avgGrade, icon: TrendingUp, tone: "bg-rose-100 text-rose-700" }
  ];

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-lg bg-slate-950 text-white shadow-soft">
        <div className="grid gap-6 p-5 md:grid-cols-[1.2fr_0.8fr] lg:p-7">
          <div className="flex min-h-48 flex-col justify-between gap-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="rounded-full bg-white/10 px-3 py-1">Abogacía</span>
              <span>{formatDate(new Date().toISOString())}</span>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-violet-200">Panel académico</p>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-normal md:text-4xl">Buen día, {settings.name}. Tu cursada de {settings.degree} está ordenada.</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-md bg-violet-500 px-4 py-2 text-sm font-medium"><Scale className="h-4 w-4" /> Revisar materias</span>
              <span className="inline-flex items-center gap-2 rounded-md bg-white/10 px-4 py-2 text-sm font-medium"><Gavel className="h-4 w-4" /> Preparar parciales</span>
            </div>
          </div>
          <div className="rounded-lg bg-white p-4 text-slate-950">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">Avance de estudio</p>
                <p className="text-3xl font-semibold">{metrics.studyProgress}%</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-violet-100 text-violet-700"><FileText className="h-5 w-5" /></span>
            </div>
            <Progress value={metrics.studyProgress} />
            <div className="mt-5 space-y-3">
              {upcoming.map((exam) => {
                const subject = subjects.find((item) => item.id === exam.subjectId);
                const distance = daysUntil(exam.date);
                return (
                  <div key={exam.id} className="flex items-center justify-between rounded-md bg-slate-50 p-3">
                    <div>
                      <p className="text-sm font-semibold">{exam.title}</p>
                      <p className="text-xs text-slate-500">{subject?.name} · {formatDate(exam.date)}</p>
                    </div>
                    <Badge variant={distance <= 3 ? "urgent" : "medium"}>{distance <= 0 ? "Hoy" : `${distance} días`}</Badge>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label}>
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="mt-3 text-3xl font-semibold">{card.value}</p>
                </div>
                <span className={`grid h-11 w-11 place-items-center rounded-lg ${card.tone}`}>
                  <Icon className="h-5 w-5" />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardContent className="p-0">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div>
                <h3 className="font-semibold">Agenda de cursada</h3>
                <p className="text-sm text-muted-foreground">Tareas y entregas más cercanas</p>
              </div>
              <Badge variant="medium">Esta semana</Badge>
            </div>
            <div className="divide-y">
              {recentTasks.map((task) => {
                const subject = subjects.find((item) => item.id === task.subjectId);
                return (
                  <div key={task.id} className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_160px_110px_40px] md:items-center">
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="text-sm text-muted-foreground">{subject?.name}</p>
                    </div>
                    <span className="text-sm text-muted-foreground">{formatDate(task.dueDate)}</span>
                    <Badge variant={task.priority as BadgeVariant}>{priorityLabel[task.priority]}</Badge>
                    <span className="grid h-9 w-9 place-items-center rounded-md border text-muted-foreground"><ArrowUpRight className="h-4 w-4" /></span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-5 p-5">
            <div>
              <h3 className="font-semibold">Plan destacado</h3>
              <p className="text-sm text-muted-foreground">{activePlan?.title ?? "Sin plan activo"}</p>
            </div>
            <div className="rounded-lg bg-slate-950 p-5 text-white">
              <p className="text-sm text-slate-300">Progreso</p>
              <p className="mt-1 text-4xl font-semibold">{activePlanProgress}%</p>
              <Progress value={activePlanProgress} className="mt-4 bg-white/20" />
            </div>
            <div className="space-y-2">
              {activePlan?.topics.slice(0, 3).map((topic) => (
                <div key={topic.id} className="flex items-center gap-3 rounded-md border p-3 text-sm">
                  <span className={topic.completed ? "h-2.5 w-2.5 rounded-full bg-emerald-500" : "h-2.5 w-2.5 rounded-full bg-amber-400"} />
                  <span className={topic.completed ? "text-muted-foreground line-through" : ""}>{topic.title}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <DashboardCharts tasks={tasks} subjects={subjects} grades={grades} />
    </div>
  );
}
