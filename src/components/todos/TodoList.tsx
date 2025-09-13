import { useTodoStore } from "../../stores/todoStore";

export default function TodoList() {
  const todos = useTodoStore((s) => s.todos);
  const remove = useTodoStore((s) => s.removeTodo);

  if (todos.length === 0) return <p className="text-gray-500">(ยังไม่มีงาน)</p>;

  return (
    <ul className="space-y-2">
      {todos.map((t) => (
        <li key={t.id} className="flex items-center justify-between border rounded px-3 py-2">
          <span>{t.text}</span>
          <button onClick={() => remove(t.id)} className="text-red-600 hover:underline">ลบ</button>
        </li>
      ))}
    </ul>
  );
}
