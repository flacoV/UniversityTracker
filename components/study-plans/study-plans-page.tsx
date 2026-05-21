"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { studyPlanProgress } from "@/lib/analytics";
import { formatDate } from "@/lib/utils";
import { useAcademicStore } from "@/stores/academic-store";

export function StudyPlansPage() {
  const { studyPlans, subjects, toggleStudyTopic } = useAcademicStore();

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-primary">Planes</p>
        <h2 className="text-3xl font-semibold tracking-normal">Convertí el programa en avance real</h2>
      </section>
      <section className="grid gap-4 xl:grid-cols-2">
        {studyPlans.map((plan) => {
          const progress = studyPlanProgress(plan);
          const subject = subjects.find((item) => item.id === plan.subjectId);
          return (
            <Card key={plan.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle>{plan.title}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">{subject?.name} · {formatDate(plan.startDate)} a {formatDate(plan.endDate)}</p>
                  </div>
                  <span className="text-sm font-semibold">{progress}%</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={progress} />
                <p className="text-sm text-muted-foreground">{plan.goals}</p>
                <div className="space-y-2">
                  {plan.topics.map((topic) => (
                    <button key={topic.id} className="flex w-full items-center gap-3 rounded-md border p-3 text-left text-sm transition-colors hover:bg-secondary" onClick={() => toggleStudyTopic(plan.id, topic.id)}>
                      {topic.completed ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
                      <span className={topic.completed ? "text-muted-foreground line-through" : ""}>{topic.title}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
