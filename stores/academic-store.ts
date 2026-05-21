"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import * as seed from "@/data/mock";
import type { AcademicTask, Exam, Grade, Priority, StudyPlan, Subject, TaskStatus, UserSettings } from "@/types/academic";

type AcademicState = {
  subjects: Subject[];
  tasks: AcademicTask[];
  exams: Exam[];
  studyPlans: StudyPlan[];
  grades: Grade[];
  settings: UserSettings;
  addSubject: (subject: Omit<Subject, "id" | "createdAt" | "updatedAt">) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  addTask: (task: Omit<AcademicTask, "id" | "order" | "createdAt" | "updatedAt">) => void;
  moveTask: (taskId: string, status: TaskStatus, order: number) => void;
  updateTask: (id: string, task: Partial<AcademicTask>) => void;
  deleteTask: (id: string) => void;
  addExam: (exam: Omit<Exam, "id">) => void;
  updateExam: (id: string, exam: Partial<Exam>) => void;
  addGrade: (grade: Omit<Grade, "id">) => void;
  toggleStudyTopic: (planId: string, topicId: string) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  resetData: () => void;
};

const id = () => crypto.randomUUID();
const stamp = () => new Date().toISOString();

export const useAcademicStore = create<AcademicState>()(
  persist(
    (set, get) => ({
      subjects: seed.subjects,
      tasks: seed.tasks,
      exams: seed.exams,
      studyPlans: seed.studyPlans,
      grades: seed.grades,
      settings: seed.settings,
      addSubject: (subject) =>
        set((state) => ({
          subjects: [...state.subjects, { ...subject, id: id(), createdAt: stamp(), updatedAt: stamp() }]
        })),
      updateSubject: (subjectId, subject) =>
        set((state) => ({
          subjects: state.subjects.map((item) => (item.id === subjectId ? { ...item, ...subject, updatedAt: stamp() } : item))
        })),
      deleteSubject: (subjectId) =>
        set((state) => ({
          subjects: state.subjects.filter((subject) => subject.id !== subjectId),
          tasks: state.tasks.filter((task) => task.subjectId !== subjectId),
          exams: state.exams.filter((exam) => exam.subjectId !== subjectId),
          grades: state.grades.filter((grade) => grade.subjectId !== subjectId),
          studyPlans: state.studyPlans.filter((plan) => plan.subjectId !== subjectId)
        })),
      addTask: (task) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              ...task,
              id: id(),
              order: state.tasks.filter((item) => item.status === task.status).length,
              createdAt: stamp(),
              updatedAt: stamp()
            }
          ]
        })),
      moveTask: (taskId, status, order) =>
        set((state) => {
          const moved = state.tasks.find((task) => task.id === taskId);
          if (!moved) return state;
          const without = state.tasks.filter((task) => task.id !== taskId);
          const target = without.filter((task) => task.status === status).sort((a, b) => a.order - b.order);
          const nextTarget = [...target];
          nextTarget.splice(order, 0, { ...moved, status, updatedAt: stamp() });
          const normalized = nextTarget.map((task, index) => ({ ...task, order: index }));
          const rest = without.filter((task) => task.status !== status);
          return { tasks: [...rest, ...normalized] };
        }),
      updateTask: (taskId, task) =>
        set((state) => ({
          tasks: state.tasks.map((item) => (item.id === taskId ? { ...item, ...task, updatedAt: stamp() } : item))
        })),
      deleteTask: (taskId) => set((state) => ({ tasks: state.tasks.filter((task) => task.id !== taskId) })),
      addExam: (exam) => set((state) => ({ exams: [...state.exams, { ...exam, id: id() }] })),
      updateExam: (examId, exam) => set((state) => ({ exams: state.exams.map((item) => (item.id === examId ? { ...item, ...exam } : item)) })),
      addGrade: (grade) => set((state) => ({ grades: [...state.grades, { ...grade, id: id() }] })),
      toggleStudyTopic: (planId, topicId) =>
        set((state) => ({
          studyPlans: state.studyPlans.map((plan) =>
            plan.id === planId
              ? { ...plan, topics: plan.topics.map((topic) => (topic.id === topicId ? { ...topic, completed: !topic.completed } : topic)) }
              : plan
          )
        })),
      updateSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings } })),
      resetData: () =>
        set({
          subjects: seed.subjects,
          tasks: seed.tasks,
          exams: seed.exams,
          studyPlans: seed.studyPlans,
          grades: seed.grades,
          settings: get().settings
        })
    }),
    {
      name: "aula-legal-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        subjects: state.subjects,
        tasks: state.tasks,
        exams: state.exams,
        studyPlans: state.studyPlans,
        grades: state.grades,
        settings: state.settings
      })
    }
  )
);

export const priorityOptions: Priority[] = ["low", "medium", "high", "urgent"];
