import { useCourseStore } from "../../stores/courseStore";
import DropButton from "./DropButton";
import { calcGPA } from "../../utils/gpa";

export default function CourseList() {
  const courses = useCourseStore((s) => s.courses);
  const setGrade = useCourseStore((s) => s.setGrade);
  const removeCourse = useCourseStore((s) => s.removeCourse);

  const { gpa, totalCredits } = calcGPA(courses);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">รายวิชาที่ลงทะเบียน</h3>
        <div className="text-sm">GPA รวม (ไม่รวม W): <b>{gpa.toFixed(2)}</b> / หน่วยกิตคิดเกรด: <b>{totalCredits}</b></div>
      </div>
      {courses.length === 0 ? (
        <p className="text-gray-500">(ยังไม่มีรายวิชา)</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">รหัส</th>
              <th className="border p-2">ชื่อวิชา (ไทย)</th>
              <th className="border p-2">ชื่อวิชา (อังกฤษ)</th>
              <th className="border p-2">หน่วยกิต</th>
              <th className="border p-2">อาจารย์</th>
              <th className="border p-2">เกรด</th>
              <th className="border p-2">การทำงาน</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id}>
                <td className="border p-2 whitespace-nowrap">{c.code}</td>
                <td className="border p-2">{c.nameTH}</td>
                <td className="border p-2">{c.nameEN}</td>
                <td className="border p-2 text-center">{c.credits}</td>
                <td className="border p-2">{c.instructor}</td>
                <td className="border p-2">
                  <input
                    className="border rounded px-2 py-1 w-24"
                    placeholder="A, B+, W"
                    value={c.grade ?? ""}
                    onChange={(e) => setGrade(c.id, e.target.value)}
                  />
                </td>
                <td className="border p-2 flex gap-2">
                  <DropButton id={c.id} />
                  <button onClick={() => removeCourse(c.id)} className="px-2 py-1 rounded bg-red-600 text-white">
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
