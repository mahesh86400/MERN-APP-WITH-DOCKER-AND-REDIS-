import app, { initialize } from "../server/app.js";

export default async function handler(request, response) {
  await initialize();
  return app(request, response);
}
