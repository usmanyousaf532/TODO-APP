import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home";
import CreateTodo from "../pages/create-todo";
import EditTodo from "../pages/edit-todo";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
   {
    path: "/create-todo",
    element: <CreateTodo />
  },
   {
    path: "/edit-todo",
    element: <EditTodo />
  },
]);

export default router