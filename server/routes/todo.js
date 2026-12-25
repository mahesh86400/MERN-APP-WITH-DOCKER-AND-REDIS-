import express from "express"
import { createTodo ,getAllTodos,updateTodo,deleteTodo} from "../controllers/todo.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";

const Router= express.Router()

Router.route("/").post(isAuthenticated,createTodo,)
Router.route("/").get(isAuthenticated,getAllTodos)
Router.route("/:todoId").put(isAuthenticated,updateTodo);
Router.route("/:todoId").delete(isAuthenticated,deleteTodo)





export default Router;