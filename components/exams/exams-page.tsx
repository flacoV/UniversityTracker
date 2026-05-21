"use client";

import { FormEvent } from "react";
import { AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { daysUntil, formatDate } from "@/lib/utils";
import { useAcademicStore } from "@/stores/academic-store";
import type { ExamType } from "@/types/academic";

export function ExamsPage() {
  const { exams, subjects, addExam } = useAcademicStore();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addExam({
      title: String(form.get("title")),
      subjectId: String(form.get("subjectId")),
      date: String(form.get("date")),
      type: form.get("type") as ExamType,
      status: "upcoming",
      notes: String(form.get("notes")),
      topics: String(form.get("topics")).split(",").map((topic) => topic.trim()).filter(Boolean)
    });
    event.currentTarget.reset();
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-primary">Parciales</p>
        <h2 className="text-3xl font-semibold tracking-normal">Fechas importantes sin sorpresas</h2>
      </section>
      <Card>
        <CardHeader><CardTitle>Agregar parcial o entrega</CardTitle></CardHeader>
        <CardContent>
          <form className="grid gap-3 md:grid-cols-6" onSubmit={onSubmit}>
            <Input name="title" placeholder="Título" required />
            <Select name="subjectId" defaultValue={subjects[0]?.id}>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</Select>
            <Input name="date" type="date" required />
            <Select name="type" defaultValue="partial">
              <option value="partial">Parcial</option>
              <option value="final">Final</option>
              <option value="oral">Oral</option>
              <option value="practical-work">Trabajo práctico</option>
              <option value="assignment">Entrega</option>
              <option value="other">Otro</option>
            </Select>
            <Input name="topics" placeholder="Temas, separados por coma" className="md:col-span-2" />
            <Input name="notes" placeholder="Notas" className="md:col-span-5" />
            <Button type="submit">Agregar</Button>
          </form>
        </CardContent>
      </Card>
      <section className="grid gap-4 lg:grid-cols-2">
        {exams.map((exam) => {
          const subject = subjects.find((item) => item.id === exam.subjectId);
          const distance = daysUntil(exam.date);
          const Icon = exam.status === "completed" ? CheckCircle2 : distance < 0 ? AlertCircle : Clock;
          return (
            <Card key={exam.id}>
              <CardContent className="flex gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold">{exam.title}</h3>
                      <p className="text-sm text-muted-foreground">{subject?.name} · {formatDate(exam.date)}</p>
                    </div>
                    <Badge variant={exam.status === "completed" ? "success" : distance <= 3 ? "urgent" : "medium"}>
                      {exam.status === "completed" ? `Nota ${exam.grade}` : distance < 0 ? "Vencido" : `${distance} días`}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{exam.notes}</p>
                  <div className="flex flex-wrap gap-2">
                    {exam.topics.map((topic) => <span key={topic} className="rounded-full bg-secondary px-2.5 py-1 text-xs">{topic}</span>)}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
