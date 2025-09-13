import { create } from 'zustand';
import type { Todo } from '../types';
import { uid } from '../utils/uid';

type TodoState = {
  todos: Todo[];
  addTodo: (text: string) => void;
  removeTodo: (id: string) => void;
};

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  addTodo: (text) => set((s) => ({
    todos: [
      { id: uid(), text: text.trim(), createdAt: Date.now() },
      ...s.todos,
    ]
  })),
  removeTodo: (id) => set((s) => ({ todos: s.todos.filter(t => t.id !== id) })),
}));
