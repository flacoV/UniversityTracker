"use client";

import { useTheme } from "next-themes";
import { FormEvent, useEffect } from "react";
import { RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { priorityOptions, useAcademicStore } from "@/stores/academic-store";
import type { Priority, ThemeMode } from "@/types/academic";

const priorityLabel: Record<Priority, string> = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
  urgent: "Urgente"
};

export function SettingsPage() {
  const { settings, updateSettings, resetData } = useAcademicStore();
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme(settings.theme);
  }, [settings.theme, setTheme]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    updateSettings({
      name: String(form.get("name")),
      degree: String(form.get("degree")),
      theme: form.get("theme") as ThemeMode,
      defaultPriority: form.get("defaultPriority") as Priority,
      weeklyStudyGoal: Number(form.get("weeklyStudyGoal"))
    });
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-medium text-primary">Ajustes</p>
        <h2 className="text-3xl font-semibold tracking-normal">Preferencias académicas</h2>
      </section>
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader><CardTitle>Perfil y valores por defecto</CardTitle></CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
              <label className="space-y-2 text-sm font-medium">Nombre<Input name="name" defaultValue={settings.name} /></label>
              <label className="space-y-2 text-sm font-medium">Carrera<Input name="degree" defaultValue={settings.degree} /></label>
              <label className="space-y-2 text-sm font-medium">Tema<Select name="theme" defaultValue={settings.theme}><option value="light">Claro</option><option value="dark">Oscuro</option><option value="system">Sistema</option></Select></label>
              <label className="space-y-2 text-sm font-medium">Prioridad por defecto<Select name="defaultPriority" defaultValue={settings.defaultPriority}>{priorityOptions.map((priority) => <option key={priority} value={priority}>{priorityLabel[priority]}</option>)}</Select></label>
              <label className="space-y-2 text-sm font-medium">Meta semanal de estudio<Input name="weeklyStudyGoal" type="number" min="1" defaultValue={settings.weeklyStudyGoal} /></label>
              <div className="flex items-end"><Button type="submit"><Save className="h-4 w-4" /> Guardar preferencias</Button></div>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Datos</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">Tus datos se guardan en localStorage con una clave versionada. Las acciones del store quedan aisladas para poder conectar un repositorio en la nube más adelante.</p>
            <Button variant="outline" className="w-full" onClick={resetData}><RotateCcw className="h-4 w-4" /> Restaurar datos base</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
