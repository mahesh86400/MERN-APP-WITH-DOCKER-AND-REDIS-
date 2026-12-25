import { useEffect, useState } from "react";
import AddTodoForm from "@/components/todo/AddTodoForm";
import TodoHeader from "@/components/todo/TodoHeader";
import TodoList from "@/components/todo/TodoList";
import PublicNavbar from "@/components/PublicNavbar";
import getTodos from "@/api/todo/getTodos";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getTodos()
      .then((todos) => {
        if (!ignore) {
          setTodos(todos);
        }
      })
      .catch((error) => {
        if (!ignore) {
          setError(error.message);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleAdded = (createdTodo) => {
    setTodos((currentTodos) => [createdTodo, ...currentTodos]);
  };

  const handleDeleted = (todoId) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo._id !== todoId),
    );
  };

  const handleUpdated = (updatedTodo) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo._id === updatedTodo._id ? updatedTodo : todo,
      ),
    );
  };

  return (
    <div className="min-h-screen">
      <PublicNavbar />

      <main className="relative min-h-[calc(100vh-57px)] overflow-hidden bg-gradient-to-br from-violet-50 via-background to-rose-50 px-4 py-10 text-foreground sm:px-6 sm:py-14 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-violet-950">
        <div className="absolute -left-20 top-20 size-72 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/10" />
        <div className="absolute -right-24 bottom-10 size-80 rounded-full bg-rose-400/20 blur-3xl dark:bg-fuchsia-500/10" />

        <section className="relative mx-auto max-w-3xl">
          <div className="rounded-[28px] border border-white/70 bg-white/75 p-5 shadow-2xl shadow-violet-500/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 sm:p-8">
            <TodoHeader />

            <AddTodoForm onAdded={handleAdded} />

            {error && (
              <p role="alert" className="mt-4 text-sm text-red-500">
                {error}
              </p>
            )}

            <TodoList
              todos={todos}
              onDeleted={handleDeleted}
              onUpdated={handleUpdated}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Todo;
