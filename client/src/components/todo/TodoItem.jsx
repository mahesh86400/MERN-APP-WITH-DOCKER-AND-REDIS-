import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import deleteTodo from "@/api/todo/deleteTodo";
import updateTodo from "@/api/todo/updateTodo";

const TodoItem = ({ todo, onDeleted, onUpdated }) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setError("");

    try {
      await deleteTodo(todo._id);
      onDeleted(todo._id);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleUpdate = async () => {
    const todoTitle = title.trim();
    const todoDescription = description.trim();

    if (todoTitle === "" || todoDescription === "") {
      return;
    }

    setError("");

    try {
      const updatedTodo = await updateTodo(
        todo._id,
        todoTitle,
        todoDescription,
      );
      onUpdated(updatedTodo);
      setEditing(false);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div>
      <article className="group flex flex-col gap-3 rounded-2xl border border-border bg-card/80 p-4 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/40 hover:shadow-lg dark:border-white/15 sm:flex-row sm:items-center">
        {editing ? (
          <div className="grid flex-1 gap-3 sm:grid-cols-2">
            <Input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Title"
            />
            <Input
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Description"
            />
          </div>
        ) : (
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-violet-500" />
            <div>
              <p className="break-words text-sm font-semibold">{todo.title}</p>
              <p className="mt-1 break-words text-sm text-muted-foreground">
                {todo.description}
              </p>
            </div>
          </div>
        )}

        {editing ? (
          <div className="flex gap-2 opacity-100 transition-opacity sm:opacity-70 sm:group-hover:opacity-100">
            <Button size="sm" onClick={handleUpdate}>
              Save
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setTitle(todo.title);
                setDescription(todo.description);
                setEditing(false);
              }}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Button size="sm" onClick={() => setEditing(true)}>
              Edit
            </Button>

            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
            >
              Delete
            </Button>
          </div>
        )}
      </article>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default TodoItem;
