"use client";

import { FormEvent, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { formatDate } from "@/lib/utils";
import { priorityOptions, useAcademicStore } from "@/stores/academic-store";
import type { Priority, TaskStatus } from "@/types/academic";

const columns: { id: TaskStatus; label: string }[] = [
  { id: "pending", label: "Pendientes" },
  { id: "in-progress", label: "En curso" },
  { id: "completed", label: "Completadas" }
];

const priorityLabel: Record<Priority, string> = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
  urgent: "Urgente"
};

export function TaskBoard() {
  const { tasks, subjects, addTask, moveTask, deleteTask } = useAcademicStore();
  const [dragged, setDragged] = useState<string | null>(null);
  const grouped = useMemo(() => columns.map((column) => ({ ...column, tasks: tasks.filter((task) => task.status === column.id).sort((a, b) => a.order - b.order) })), [tasks]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addTask({
      title: String(form.get("title")),
      description: String(form.get("description")),
      subjectId: String(form.get("subjectId")),
      dueDate: String(form.get("dueDate")),
      priority: form.get("priority") as Priority,
      status: "pending",
      tags: String(form.get("tags")).split(",").map((tag) => tag.trim()).filter(Boolean)
    });
    event.currentTarget.reset();
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-primary">Tareas</p>
        <h2 className="text-3xl font-semibold tracking-normal">Arrastrá, enfocá y cerrá pendientes</h2>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Plus className="h-4 w-4" /> Agregar tarea</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3 md:grid-cols-6" onSubmit={onSubmit}>
            <Input name="title" placeholder="Título" required />
            <Input name="description" placeholder="Descripción" className="md:col-span-2" />
            <Select name="subjectId" required defaultValue={subjects[0]?.id}>
              {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
            </Select>
            <Input name="dueDate" type="date" required />
            <Select name="priority" defaultValue="medium">{priorityOptions.map((priority) => <option key={priority} value={priority}>{priorityLabel[priority]}</option>)}</Select>
            <Input name="tags" placeholder="etiquetas, separadas por coma" className="md:col-span-5" />
            <Button type="submit">Crear tarea</Button>
          </form>
        </CardContent>
      </Card>

      <section className="grid gap-4 xl:grid-cols-3">
        {grouped.map((column) => (
          <div
            key={column.id}
            className="min-h-[420px] rounded-lg border bg-secondary/40 p-3"
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => dragged && moveTask(dragged, column.id, column.tasks.length)}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <h3 className="font-semibold">{column.label}</h3>
              <Badge>{column.tasks.length}</Badge>
            </div>
            <div className="space-y-3">
              {column.tasks.map((task, index) => {
                const subject = subjects.find((item) => item.id === task.subjectId);
                return (
                  <Card
                    key={task.id}
                    draggable
                    onDragStart={() => setDragged(task.id)}
                    onDragEnd={() => setDragged(null)}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.stopPropagation();
                      if (dragged) moveTask(dragged, column.id, index);
                    }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <CardContent className="space-y-3 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium">{task.title}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => deleteTask(task.id)} aria-label="Eliminar tarea"><Trash2 className="h-4 w-4" /></Button>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={task.priority}>{priorityLabel[task.priority]}</Badge>
                        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs">{subject?.name}</span>
                        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs">{formatDate(task.dueDate)}</span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
