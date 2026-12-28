"use client";

import { useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { name: "Revise class notes", done: false },
    { name: "Practice coding", done: false },
    { name: "Complete assignment", done: false }
  ]);

  const completed = tasks.filter(task => task.done).length;

  function toggleTask(index: number) {
    setTasks(tasks.map((task, i) =>
      i === index ? { ...task, done: !task.done } : task
    ));
  }

  return (
    <div style={{
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
    }}>
      <a href="#home" style={{ color: "white" }}>
        Home</a>
      <a href="#features" style={{ color: "white" }}>
        Features</a>
      <a href="/dashboard" style={{ color: "white",textDecoration: "none" }}>
        Dashboard</a>

      <h1 style={{ marginTop: "30px" }}>
        Student Dashboard
      </h1>

      <p>Welcome to your SmartStudy dashboard.</p>

      <section style={{
        background: "#1e293b",
        padding: "25px",
        borderRadius: "15px",
        marginTop: "30px",
        maxWidth: "600px"
      }}>
        <h2>Today's Study Goals</h2>

        {tasks.map((task, index) => (
          <label key={index} style={{
            display: "block",
            padding: "12px",
            margin: "10px 0",
            background: "#334155",
            borderRadius: "8px",
            cursor: "pointer"
          }}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(index)}
            />
            {" "}
            {task.name}
          </label>
        ))}

        <h3>
          Progress: {completed} / {tasks.length} tasks
        </h3>

        <progress
          value={completed}
          max={tasks.length}
          style={{ width: "100%" }}
        />
      </section>
    </div>
  );
}