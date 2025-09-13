import { useCourseStore } from "../../stores/courseStore";

export default function CourseDrop() {
  const dropped = useCourseStore((s) => s.dropped);
  const restore = useCourseStore((s) => s.restoreCourse);
  const remove = useCourseStore((s) => s.removeCourse);

  return (
    <div className="space-y-2">
      <h3 className="font-semibold">รายวิชาที่ถอน (แยกแสดง)</h3>
      {dropped.length === 0 ? (
        <p className="text-gray-500">(ยังไม่มีวิชาที่ถอน)</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">รหัส</th>
              <th className="border p-2">ชื่อวิชา (ไทย)</th>
              <th className="border p-2">หน่วยกิต</th>
              <th className="border p-2">เกรด</th>
              <th className="border p-2">การทำงาน</th>
            </tr>
          </thead>
          <tbody>
            {dropped.map((c) => (
              <tr key={c.id}>
                <td className="border p-2 whitespace-nowrap">{c.code}</td>
                <td className="border p-2">{c.nameTH}</td>
                <td className="border p-2 text-center">{c.credits}</td>
                <td className="border p-2">{c.grade ?? "W"}</td>
                <td className="border p-2 flex gap-2">
                  <button onClick={() => restore(c.id)} className="px-2 py-1 rounded bg-blue-600 text-white">กู้คืน</button>
                  <button onClick={() => remove(c.id)} className="px-2 py-1 rounded bg-red-600 text-white">ลบ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
