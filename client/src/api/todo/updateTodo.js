import { TODO_API_URL } from "@/lib/api";

const updateTodo = async (todoId, title, description) => {
  const response = await fetch(`${TODO_API_URL}/${todoId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      title,
      description,
    }),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Could not update todo");
  }

  return data.todo;
};

export default updateTodo;
