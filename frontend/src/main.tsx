import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Login from "./pages/Login";
import GuestList from "./pages/GuestList";
import PrivateRoute from "./components/PrivateRoute";
import "./index.css";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: (
      <PrivateRoute allowedRoles={["CEREMONIALIST"]}>
        <Header />
        <Dashboard />
      </PrivateRoute>
    ),
  },
  {
    path: "/guests",
    element: (
      <PrivateRoute allowedRoles={["ADMIN"]}>
        <Header />
        <GuestList />
      </PrivateRoute>
    ),
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
