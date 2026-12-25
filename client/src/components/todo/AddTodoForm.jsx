import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import createTodo from "@/api/todo/createTodo";

const AddTodoForm = ({ onAdded }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const todoTitle = title.trim();
    const todoDescription = description.trim();

    if (todoTitle === "" || todoDescription === "") {
      return;
    }

    setError("");
    setLoading(true);

    try {
      const createdTodo = await createTodo(todoTitle, todoDescription);
      setTitle("");
      setDescription("");
      onAdded(createdTodo);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form
        className="rounded-2xl border border-border bg-background/70 p-4 shadow-sm"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium" htmlFor="todo-title">
              Title
            </label>
            <Input
              id="todo-title"
              className="h-12"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter a title"
              required
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium"
              htmlFor="todo-description"
            >
              Description
            </label>
            <Input
              id="todo-description"
              className="h-12"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Enter a description"
              required
            />
          </div>
        </div>

        <Button
          className="mt-4 h-12 w-full rounded-xl px-6 shadow-lg shadow-violet-500/20 sm:w-auto"
          type="submit"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add todo"}
        </Button>
      </form>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default AddTodoForm;
