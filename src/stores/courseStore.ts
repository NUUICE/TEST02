import { create } from 'zustand';
import type { Course } from '../types';
import { uid } from '../utils/uid';

type CourseState = {
  courses: Course[];
  dropped: Course[];
  addCourse: (c: Omit<Course, 'id'>) => void;
  removeCourse: (id: string) => void;
  dropCourse: (id: string) => void;
  setGrade: (id: string, grade: string) => void;
  restoreCourse: (id: string) => void;
  clearAll: () => void;
};

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  dropped: [],
  addCourse: (c) => set((s) => ({ courses: [...s.courses, { ...c, id: uid() }] })),
  removeCourse: (id) => set((s) => ({
    courses: s.courses.filter(x => x.id !== id),
    dropped: s.dropped.filter(x => x.id !== id),
  })),
  dropCourse: (id) => set((s) => {
    const willDrop = s.courses.find(x => x.id === id);
    if (!willDrop) return {} as any;
    const droppedCourse: Course = { ...willDrop, grade: willDrop.grade ?? 'W' };
    return {
      courses: s.courses.filter(x => x.id !== id),
      dropped: [...s.dropped, droppedCourse],
    };
  }),
  setGrade: (id, grade) => set((s) => ({
    courses: s.courses.map(x => x.id === id ? { ...x, grade } : x),
  })),
  restoreCourse: (id) => set((s) => {
    const found = s.dropped.find(x => x.id === id);
    if (!found) return {} as any;
    return {
      dropped: s.dropped.filter(x => x.id !== id),
      courses: [...s.courses, found],
    };
  }),
  clearAll: () => set({ courses: [], dropped: [] }),
}));
