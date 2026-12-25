dns.setServers(["8.8.8.8", "1.1.1.1"]);
import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/database.js";
import dns from "dns";
import bodyParser from "body-parser";
import userRouter from "./routes/user.js";
import todoRouter from "./routes/todo.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { createClient } from "redis";
import { pathToFileURL } from "node:url";

dotenv.config();

const redisClient = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

redisClient.on("error", (error) => {
  console.error("Redis error:", error);
});

const app = express();
const port = process.env.PORT || 3000;
const configuredClientUrl = process.env.CLIENT_URL || "http://localhost:5173";
const cleanClientUrl = configuredClientUrl
  .replace(/^https?:\/\//, "")
  .replace(/\/$/, "");
const clientHost = cleanClientUrl.includes(".")
  ? cleanClientUrl
  : `${cleanClientUrl}.onrender.com`;
const clientUrl = `https://${clientHost}`;

let initializationPromise;

export const initialize = () => {
  if (!initializationPromise) {
    initializationPromise = (async () => {
      await connectDB();
      await redisClient.connect();
      console.log("Redis connected");
    })();
  }

  return initializationPromise;
};

app.use(
  cors({
    origin: clientUrl,
    credentials: true,
  }),
);
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/v1/user", userRouter);
app.use("/api/v1/todo", todoRouter);

const isDirectRun =
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  await initialize();
  app.listen(port, () => {
    console.log("server is listening at port", port);
  });
}

export default app;
