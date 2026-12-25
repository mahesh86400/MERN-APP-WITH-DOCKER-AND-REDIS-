const TodoHeader = () => {
  return (
    <div className="mb-7 flex items-start justify-between gap-4 sm:mb-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-300">
          My workspace
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          My Todos
        </h1>
        <p className="mt-2 max-w-lg text-sm text-muted-foreground sm:text-base">
          Add tasks, edit them, and keep your day organized.
        </p>
      </div>

      <div className="hidden size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xl font-bold text-white shadow-lg shadow-violet-500/20 sm:flex">
        ✓
      </div>
    </div>
  );
};

export default TodoHeader;
