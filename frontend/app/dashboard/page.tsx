"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { name: "Revise class notes", done: false },
    { name: "Practice coding", done: false },
    { name: "Complete assignment", done: false },
  ]);

  const completed = tasks.filter((task) => task.done).length;

  function toggleTask(index: number) {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, done: !task.done } : task
      )
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-slate-900 text-white">
      <Navbar />

      <div className="flex-1 px-6 py-10 md:px-12">
        <Link
          href="/"
          className="inline-block rounded-lg bg-violet-600 px-5 py-3 font-bold"
        >
          ← Back to Home
        </Link>

        <h1 className="mt-8 text-3xl font-bold">
          Student Dashboard
        </h1>

        <p className="mt-3 text-slate-300">
          Welcome to your SmartStudy dashboard.
        </p>

        <section className="mt-8 max-w-xl rounded-2xl bg-slate-800 p-6">
          <h2 className="text-xl font-bold">
            Today's Study Goals
          </h2>

          {tasks.map((task, index) => (
            <label
              key={index}
              className="my-3 flex cursor-pointer items-center gap-3 rounded-lg bg-slate-700 p-3"
            >
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(index)}
              />
              {task.name}
            </label>
          ))}

          <h3 className="mt-5 font-semibold">
            Progress: {completed} / {tasks.length} tasks
          </h3>

          <progress
            value={completed}
            max={tasks.length}
            className="mt-3 w-full accent-violet-500"
          />
        </section>
      </div>

      <Footer />
    </main>
  );
}