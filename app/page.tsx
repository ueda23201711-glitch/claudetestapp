"use client";

import { useState, useEffect } from "react";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos([
      { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() },
      ...todos,
    ]);
    setInput("");
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-100 flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-indigo-700 tracking-tight">やること</h1>
          <p className="text-slate-400 mt-1 text-sm">
            {todos.length === 0
              ? "タスクを追加してみましょう"
              : `残り ${remaining} 件 / 全 ${todos.length} 件`}
          </p>
        </div>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力…"
            className="flex-1 rounded-xl border border-indigo-200 bg-white px-4 py-3 text-slate-700 placeholder-slate-300 shadow-sm outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          <button
            onClick={addTodo}
            className="rounded-xl bg-indigo-600 px-5 py-3 text-white font-semibold shadow-sm hover:bg-indigo-700 active:scale-95 transition"
          >
            追加
          </button>
        </div>

        <ul className="space-y-3">
          {todos.length === 0 && (
            <li className="text-center text-slate-300 py-12 text-sm">タスクがありません</li>
          )}
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm group transition hover:shadow-md"
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                  todo.completed
                    ? "bg-indigo-500 border-indigo-500"
                    : "border-slate-300 hover:border-indigo-400"
                }`}
              >
                {todo.completed && (
                  <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>

              <span
                className={`flex-1 text-sm transition-colors ${
                  todo.completed ? "line-through text-slate-300" : "text-slate-700"
                }`}
              >
                {todo.text}
              </span>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 transition-all"
                aria-label="削除"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>

        {todos.some((t) => t.completed) && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setTodos(todos.filter((t) => !t.completed))}
              className="text-xs text-slate-400 hover:text-red-400 transition-colors"
            >
              完了済みをすべて削除
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
