import TodoItem from "./TodoItem";

const TodoList = ({ todos, onDeleted, onUpdated }) => {
  if (todos.length === 0) {
    return (
      <div className="mt-8 rounded-3xl border border-dashed border-violet-300/50 bg-violet-50/60 p-10 text-center dark:border-violet-400/20 dark:bg-violet-500/5">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-violet-100 text-2xl text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
          ✓
        </div>
        <p className="mt-4 font-semibold text-foreground">No todos yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Add your first task above.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-3" aria-label="Todo list">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onDeleted={onDeleted}
          onUpdated={onUpdated}
        />
      ))}
    </div>
  );
};

export default TodoList;
