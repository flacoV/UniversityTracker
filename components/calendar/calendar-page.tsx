"use client";

import { CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { useAcademicStore } from "@/stores/academic-store";
import type { BadgeVariant } from "@/components/ui/badge";

type CalendarItem = {
  id: string;
  date: string;
  title: string;
  kind: string;
  subjectId: string;
  tone: BadgeVariant;
};

export function CalendarPage() {
  const { tasks, exams, studyPlans, subjects } = useAcademicStore();
  const items: CalendarItem[] = [
    ...tasks.map((task) => ({ id: task.id, date: task.dueDate, title: task.title, kind: "Tarea", subjectId: task.subjectId, tone: task.priority as BadgeVariant })),
    ...exams.map((exam) => ({ id: exam.id, date: exam.date, title: exam.title, kind: "Parcial", subjectId: exam.subjectId, tone: (exam.status === "completed" ? "success" : "urgent") as BadgeVariant })),
    ...studyPlans.flatMap((plan) => [
      { id: `${plan.id}-start`, date: plan.startDate, title: `Inicio: ${plan.title}`, kind: "Plan", subjectId: plan.subjectId, tone: "medium" as BadgeVariant },
      { id: `${plan.id}-end`, date: plan.endDate, title: `Cierre: ${plan.title}`, kind: "Hito", subjectId: plan.subjectId, tone: "high" as BadgeVariant }
    ])
  ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const grouped = items.reduce<Record<string, CalendarItem[]>>((acc, item) => {
    acc[item.date] = [...(acc[item.date] ?? []), item];
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-primary">Calendario</p>
        <h2 className="text-3xl font-semibold tracking-normal">Todo lo que tiene fecha</h2>
      </section>
      <section className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
        {Object.entries(grouped).map(([date, dayItems]) => (
          <Card key={date}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><CalendarDays className="h-4 w-4" /> {formatDate(date)}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {dayItems.map((item) => (
                <div key={item.id} className="rounded-md border p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="font-medium">{item.title}</p>
                    <Badge variant={item.tone}>{item.kind}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{subjects.find((subject) => subject.id === item.subjectId)?.name}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
