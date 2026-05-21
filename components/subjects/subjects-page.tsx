"use client";

import { Search, Trash2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { averageForSubject } from "@/lib/analytics";
import { formatDate } from "@/lib/utils";
import { useAcademicStore } from "@/stores/academic-store";

const SYLLABUS_WORD_LIMIT = 20;

function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function visibleSyllabus(topics: string[], expanded: boolean) {
  if (expanded) return topics;

  let words = 0;
  const visible: string[] = [];

  for (const topic of topics) {
    const nextWords = countWords(topic);
    if (visible.length > 0 && words + nextWords > SYLLABUS_WORD_LIMIT) break;
    visible.push(topic);
    words += nextWords;
    if (words >= SYLLABUS_WORD_LIMIT) break;
  }

  return visible;
}

export function SubjectsPage() {
  const { subjects, grades, addSubject, deleteSubject } = useAcademicStore();
  const [query, setQuery] = useState("");
  const [expandedSyllabus, setExpandedSyllabus] = useState<string[]>([]);
  const filtered = useMemo(() => subjects.filter((subject) => subject.name.toLowerCase().includes(query.toLowerCase())), [subjects, query]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addSubject({
      name: String(form.get("name")),
      professor: String(form.get("professor")),
      schedule: String(form.get("schedule")),
      averageGrade: 0,
      progress: 0,
      notes: String(form.get("notes")),
      syllabus: String(form.get("syllabus")).split(",").map((item) => item.trim()).filter(Boolean),
      color: String(form.get("color")),
      icon: "BookOpen"
    });
    event.currentTarget.reset();
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Materias</p>
          <h2 className="text-3xl font-semibold tracking-normal">Centro de control de la cursada</h2>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Buscar materias" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Crear materia</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3 md:grid-cols-6" onSubmit={onSubmit}>
            <Input name="name" placeholder="Nombre de la materia" required />
            <Input name="professor" placeholder="Docente" required />
            <Input name="schedule" placeholder="Horario" required />
            <Input name="syllabus" placeholder="Temas del programa, separados por coma" className="md:col-span-2" />
            <Input name="color" type="color" defaultValue="#7c3aed" aria-label="Color de la materia" />
            <Input name="notes" placeholder="Observaciones" className="md:col-span-5" />
            <Button type="submit">Agregar materia</Button>
          </form>
        </CardContent>
      </Card>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((subject) => {
          const subjectGrades = grades
            .filter((grade) => grade.subjectId === subject.id)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
          const hasGrades = subjectGrades.length > 0;
          const averageGrade = averageForSubject(subject.id, grades);
          const expanded = expandedSyllabus.includes(subject.id);
          const shownTopics = visibleSyllabus(subject.syllabus, expanded);
          const hasHiddenTopics = shownTopics.length < subject.syllabus.length;

          return (
            <Card key={subject.id}>
              <CardHeader className="flex-row items-start justify-between gap-3">
                <div>
                  <div className="mb-3 h-2 w-16 rounded-full" style={{ backgroundColor: subject.color }} />
                  <CardTitle>{subject.name}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">{subject.professor} · {subject.schedule}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => deleteSubject(subject.id)} aria-label={`Eliminar ${subject.name}`}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>Avance</span>
                    <span className="font-medium">{subject.progress}%</span>
                  </div>
                  <Progress value={subject.progress} />
                </div>

                <div className="flex justify-between rounded-md bg-secondary p-3 text-sm">
                  <span>Promedio</span>
                  <span className="font-semibold">{hasGrades ? averageGrade : "Sin notas"}</span>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">Notas cargadas</p>
                  {hasGrades ? (
                    <div className="space-y-2">
                      {subjectGrades.map((grade) => (
                        <div key={grade.id} className="flex items-center justify-between gap-3 rounded-md border bg-background/40 px-3 py-2 text-sm">
                          <div className="min-w-0">
                            <p className="truncate font-medium">{grade.title}</p>
                            <p className="text-xs text-muted-foreground">{formatDate(grade.date)} · peso {grade.weight}</p>
                          </div>
                          <span className="shrink-0 rounded-md bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary">{grade.value}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Sin notas todavía.</p>
                  )}
                </div>

                {subject.notes && <p className="text-sm text-muted-foreground">{subject.notes}</p>}

                <div className="flex flex-wrap items-center gap-2">
                  {shownTopics.map((topic) => (
                    <span key={topic} className="rounded-full bg-secondary px-2.5 py-1 text-xs">{topic}</span>
                  ))}
                  {(hasHiddenTopics || expanded) && (
                    <button
                      type="button"
                      className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
                      onClick={() =>
                        setExpandedSyllabus((current) =>
                          current.includes(subject.id) ? current.filter((id) => id !== subject.id) : [...current, subject.id]
                        )
                      }
                    >
                      {expanded ? "leer menos" : "leer más"}
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
