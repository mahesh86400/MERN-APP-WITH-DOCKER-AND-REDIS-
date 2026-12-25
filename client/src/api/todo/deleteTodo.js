import { TODO_API_URL } from "@/lib/api";

const deleteTodo = async (todoId) => {
  const response = await fetch(`${TODO_API_URL}/${todoId}`, {
    method: "DELETE",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Could not delete todo");
  }

  return data;
};

export default deleteTodo;
