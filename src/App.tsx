import TodoForm from './components/todos/TodoForm';
import TodoList from './components/todos/TodoList';
import CourseForm from './components/courses/CourseForm';
import CourseList from './components/courses/CourseList';
import CourseDrop from './components/courses/CourseDrop';

export default function App() {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">State Management with Zustand</h1>
        <p className="text-gray-600">TodoList + ระบบถอนรายวิชา (แยก Component ทั้งเพิ่ม/ลบ/แสดงผล)</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">TodoList (ข้อมูลเก็บใน Store)</h2>
        <TodoForm />
        <TodoList />
      </section>

      <hr />

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">ระบบการถอนรายวิชา</h2>
        <div className="space-y-3">
          <CourseForm />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <CourseList />
          <CourseDrop />
        </div>
      </section>
    </div>
  );
}
