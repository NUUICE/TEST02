import type { Course } from '../types';

const gradePointMap: Record<string, number> = {
  'A': 4.0,
  'B+': 3.5,
  'B': 3.0,
  'C+': 2.5,
  'C': 2.0,
  'D+': 1.5,
  'D': 1.0,
  'F': 0.0,
};

export function calcGPA(courses: Course[]): { gpa: number; totalCredits: number } {
  let points = 0;
  let credits = 0;
  for (const c of courses) {
    if (!c.grade) continue;
    const g = c.grade.trim().toUpperCase();
    if (g === 'W') continue;
    if (g in gradePointMap) {
      points += gradePointMap[g] * c.credits;
      credits += c.credits;
    }
  }
  return { gpa: credits > 0 ? +(points / credits).toFixed(2) : 0, totalCredits: credits };
}
