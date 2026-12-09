const tasks = [
  "Create Next.js project with App Router",
  "Create Home Page",
  "Create Products Page",
  "Create Product Detail Page",
  "Add search, category filter and sort",
  "Add loading and error pages",
  "Create Tasks, About and Contact pages",
  "Implement Comments and Rating",
];

export default function TasksPage() {
  return (
    <section>
      <h1 className="mb-6 text-4xl font-bold">Project Tasks</h1>

      <div className="space-y-3">
        {tasks.map((task) => (
          <label
            key={task}
            className="flex items-center gap-3 rounded-xl bg-slate-800 p-4 text-white"
          >
            <input type="checkbox" className="accent-orange-500" />
            {task}
          </label>
        ))}
      </div>
    </section>
  );
}
