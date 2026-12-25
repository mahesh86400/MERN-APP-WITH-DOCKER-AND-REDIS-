import { TODO_API_URL } from "@/lib/api";

const getTodos = async () => {
  const response = await fetch(TODO_API_URL, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Could not load todos");
  }

  return data.todo;
};

export default getTodos;
