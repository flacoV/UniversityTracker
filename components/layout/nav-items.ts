import { BarChart3, BookOpen, CalendarDays, CheckSquare, ClipboardList, GraduationCap, LayoutDashboard, Settings } from "lucide-react";

export const navItems = [
  { href: "/", label: "Panel", icon: LayoutDashboard },
  { href: "/subjects", label: "Materias", icon: BookOpen },
  { href: "/tasks", label: "Tareas", icon: CheckSquare },
  { href: "/exams", label: "Parciales", icon: ClipboardList },
  { href: "/study-plans", label: "Planes", icon: GraduationCap },
  { href: "/grades", label: "Notas", icon: BarChart3 },
  { href: "/calendar", label: "Calendario", icon: CalendarDays },
  { href: "/settings", label: "Ajustes", icon: Settings }
];
