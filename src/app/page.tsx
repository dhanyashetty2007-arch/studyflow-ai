"use client";

import { useState } from "react";

type Task = {
  id: number;
  title: string;
  subject: string;
  dueDate: string;
  priority: string;
  done: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Complete React assignment", subject: "Web Development", dueDate: "2026-12-23", priority: "High", done: false },
    { id: 2, title: "Study Data Structures", subject: "Computer Science", dueDate: "2026-12-25", priority: "Medium", done: false },
  ]);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");

  const completed = tasks.filter(t => t.done).length;
  const pending = tasks.length - completed;

  function addTask() {
    if (!title.trim() || !subject.trim() || !dueDate) {
      alert("Please fill in all fields!");
      return;
    }

    setTasks([...tasks, {
      id: Date.now(),
      title,
      subject,
      dueDate,
      priority,
      done: false
    }]);

    setTitle("");
    setSubject("");
    setDueDate("");
    setPriority("Medium");
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "Pending") return !task.done;
    if (filter === "Completed") return task.done;
    return true;
  });

  return (
    <main className="min-h-screen bg-slate-100 p-5 md:p-10">
      <div className="mx-auto max-w-6xl">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-violet-700">
              StudyFlow AI ✨
            </h1>
            <p className="mt-2 text-gray-500">
              Your personal smart study planner
            </p>
          </div>
          <span className="rounded-full bg-green-100 px-4 py-2 text-green-700">
            ● Stay focused
          </span>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <Stat title="Total Assignments" value={tasks.length} />
          <Stat title="Pending" value={pending} />
          <Stat title="Completed" value={completed} />
        </section>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow">
          <h2 className="text-2xl font-bold">Add New Assignment</h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <input
              className="rounded-lg border p-3"
              placeholder="Assignment name"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <input
              className="rounded-lg border p-3"
              placeholder="Subject"
              value={subject}
              onChange={e => setSubject(e.target.value)}
            />

            <input
              type="date"
              className="rounded-lg border p-3"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            />

            <select
              className="rounded-lg border p-3"
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <button
            onClick={addTask}
            className="mt-5 rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700"
          >
            + Add Assignment
          </button>
        </section>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">My Assignments</h2>

            <div className="flex gap-2">
              {["All", "Pending", "Completed"].map(item => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-4 py-2 text-sm ${
                    filter === item
                      ? "bg-violet-600 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {filteredTasks.length === 0 && (
            <p className="mt-6 text-gray-500">
              No assignments found.
            </p>
          )}

          {filteredTasks.map(task => (
            <div
              key={task.id}
              className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() =>
                    setTasks(tasks.map(t =>
                      t.id === task.id
                        ? { ...t, done: !t.done }
                        : t
                    ))
                  }
                  className="h-5 w-5 accent-violet-600"
                />

                <div>
                  <h3 className={`font-bold ${task.done ? "line-through text-gray-400" : ""}`}>
                    {task.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {task.subject} · Due {task.dueDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-violet-100 px-3 py-1 text-sm text-violet-700">
                  {task.priority}
                </span>

                <button
                  onClick={() =>
                    setTasks(tasks.filter(t => t.id !== task.id))
                  }
                  className="rounded-lg bg-red-100 px-3 py-2 text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-7 text-white shadow">
          <h2 className="text-2xl font-bold">Your Daily Motivation ✨</h2>
          <p className="mt-3">
            Small steps every day lead to big achievements.
            Keep learning and keep growing!
          </p>
        </section>

        <footer className="py-8 text-center text-sm text-gray-400">
          StudyFlow AI · Smart Student Planner
        </footer>

      </div>
    </main>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className="mt-3 text-3xl font-bold text-violet-700">
        {value}
      </h2>
    </div>
  );
}