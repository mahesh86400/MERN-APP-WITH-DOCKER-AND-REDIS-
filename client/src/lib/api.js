const configuredApiUrl = import.meta.env.VITE_API_URL;
const backendHost = import.meta.env.VITE_BACKEND_HOST;

const API_BASE_URL = (
  configuredApiUrl ||
  (backendHost
    ? `https://${backendHost.replace(/^https?:\/\//, "")}/api/v1`
    : "http://localhost:8080/api/v1")
).replace(/\/$/, "");

export const USER_API_URL = `${API_BASE_URL}/user`;
export const TODO_API_URL = `${API_BASE_URL}/todo`;
