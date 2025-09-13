import { useState } from "react";
import { useCourseStore } from "../../stores/courseStore";

export default function CourseForm() {
  const addCourse = useCourseStore((s) => s.addCourse);
  const [form, setForm] = useState({
    code: "",
    nameTH: "",
    nameEN: "",
    credits: 3,
    instructor: "",
    grade: "",
  });

  function update(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.code.trim() || !form.nameTH.trim()) return;
    addCourse({
      code: form.code.trim(),
      nameTH: form.nameTH.trim(),
      nameEN: form.nameEN.trim(),
      credits: Number(form.credits) || 0,
      instructor: form.instructor.trim(),
      grade: form.grade?.trim() || undefined,
    });
    setForm({ code: "", nameTH: "", nameEN: "", credits: 3, instructor: "", grade: "" });
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <input className="border rounded px-2 py-1" placeholder="รหัสวิชา"
             value={form.code} onChange={e=>update("code", e.target.value)} />
      <input className="border rounded px-2 py-1" placeholder="ชื่อวิชา (ไทย)"
             value={form.nameTH} onChange={e=>update("nameTH", e.target.value)} />
      <input className="border rounded px-2 py-1" placeholder="ชื่อวิชา (อังกฤษ)"
             value={form.nameEN} onChange={e=>update("nameEN", e.target.value)} />
      <input className="border rounded px-2 py-1" placeholder="หน่วยกิต" type="number" min={0}
             value={form.credits} onChange={e=>update("credits", Number(e.target.value))} />
      <input className="border rounded px-2 py-1" placeholder="อาจารย์ผู้สอน"
             value={form.instructor} onChange={e=>update("instructor", e.target.value)} />
      <input className="border rounded px-2 py-1" placeholder="เกรด (เช่น A, B+, W)"
             value={form.grade} onChange={e=>update("grade", e.target.value)} />
      <div className="md:col-span-2 flex gap-2">
        <button className="px-3 py-1 rounded bg-black text-white">เพิ่มรายวิชา</button>
      </div>
    </form>
  );
}
