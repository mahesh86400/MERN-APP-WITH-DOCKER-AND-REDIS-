import express from "express";
import {
  getCurrentUser,
  login,
  logout,
  register,
} from "../controllers/user.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";

const Router = express.Router();

Router.route("/register").post(register);
Router.route("/login").post(login);
Router.route("/logout").get(logout);
Router.route("/me").get(isAuthenticated, getCurrentUser);

export default Router;
