"use client";

import { FormEvent } from "react";
import { DashboardCharts } from "@/components/dashboard/charts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { averageForSubject, weightedAverage } from "@/lib/analytics";
import { formatDate } from "@/lib/utils";
import { useAcademicStore } from "@/stores/academic-store";
import type { GradeType } from "@/types/academic";

export function GradesPage() {
  const { grades, subjects, tasks, addGrade } = useAcademicStore();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addGrade({
      subjectId: String(form.get("subjectId")),
      title: String(form.get("title")),
      type: form.get("type") as GradeType,
      value: Number(form.get("value")),
      weight: Number(form.get("weight")),
      date: String(form.get("date"))
    });
    event.currentTarget.reset();
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-primary">Notas</p>
        <h2 className="text-3xl font-semibold tracking-normal">Rendimiento fácil de leer</h2>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card><CardContent className="p-5"><p className="text-sm text-muted-foreground">Promedio general</p><p className="mt-2 text-3xl font-semibold">{weightedAverage(grades)}</p></CardContent></Card>
        {subjects.slice(0, 3).map((subject) => (
          <Card key={subject.id}><CardContent className="p-5"><p className="text-sm text-muted-foreground">{subject.name}</p><p className="mt-2 text-3xl font-semibold">{averageForSubject(subject.id, grades)}</p></CardContent></Card>
        ))}
      </section>
      <Card>
        <CardHeader><CardTitle>Agregar nota</CardTitle></CardHeader>
        <CardContent>
          <form className="grid gap-3 md:grid-cols-6" onSubmit={onSubmit}>
            <Input name="title" placeholder="Título" required />
            <Select name="subjectId" defaultValue={subjects[0]?.id}>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</Select>
            <Select name="type" defaultValue="exam"><option value="exam">Examen</option><option value="practical-work">Trabajo práctico</option><option value="oral">Oral</option><option value="final">Final</option><option value="assignment">Entrega</option></Select>
            <Input name="value" type="number" min="0" max="10" step="0.1" placeholder="Nota" required />
            <Input name="weight" type="number" min="0.1" step="0.1" defaultValue="1" required />
            <Input name="date" type="date" required />
            <Button type="submit">Guardar nota</Button>
          </form>
        </CardContent>
      </Card>
      <DashboardCharts tasks={tasks} subjects={subjects} grades={grades} />
      <Card>
        <CardHeader><CardTitle>Registro de notas</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {grades.map((grade) => (
            <div key={grade.id} className="flex items-center justify-between rounded-md border p-3 text-sm">
              <span>{grade.title} · {subjects.find((subject) => subject.id === grade.subjectId)?.name}</span>
              <span className="font-semibold">{grade.value} · {formatDate(grade.date)}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
