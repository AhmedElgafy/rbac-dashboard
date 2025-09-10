import { createBrowserRouter } from "react-router";
import Dashboard from "./routes/dashboard";
import Layout from "./routes/layout";
import Clients from "./routes/clients";
import Users from "./routes/users";
import ClientById from "./components/clientById/clientById";
import EditProfile from "./routes/editProfile";
import Login from "./routes/login";
import Authorization from "./components/authorization/authorization";
import NotFound from "./routes/not-found";
import Home from "./routes/home";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  {
    path: "",
    element: <Layout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/users",
        element: (
          <Authorization allowedFor={["Manager", "HR"]}>
            <Users />
          </Authorization>
        ),
      },
      {
        path: "/clients",
        element: (
          <Authorization allowedFor={["Manager", "Sales"]}>
            <Clients />
          </Authorization>
        ),
      },
      {
        path: "/clients/:id",
        element: (
          <Authorization allowedFor={["Manager", "Sales"]}>
            <ClientById />
          </Authorization>
        ),
      },
      { path: "/editProfile", element: <EditProfile /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);
