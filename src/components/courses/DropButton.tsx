import { useCourseStore } from "../../stores/courseStore";

export default function DropButton({ id }: { id: string }) {
  const drop = useCourseStore((s) => s.dropCourse);
  return (
    <button onClick={() => drop(id)} className="px-2 py-1 rounded bg-yellow-500 text-black">
      ถอนรายวิชา
    </button>
  );
}
