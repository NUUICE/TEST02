import { useState } from "react";
import { useTodoStore } from "../../stores/todoStore";

export default function TodoForm() {
  const [text, setText] = useState("");
  const addTodo = useTodoStore((s) => s.addTodo);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  }

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="พิมพ์สิ่งที่ต้องทำ..."
        className="border rounded px-2 py-1 flex-1"
      />
      <button className="px-3 py-1 rounded bg-black text-white">เพิ่ม</button>
    </form>
  );
}
