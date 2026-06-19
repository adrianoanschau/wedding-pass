import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

type PrivateRouteProps = {
  children: ReactNode;
  allowedRoles: Array<"ADMIN" | "CEREMONIALIST">;
};

function PrivateRoute({ children, allowedRoles }: PrivateRouteProps) {
  const token = localStorage.getItem("token");
  const userString = localStorage.getItem("user");

  if (!token || !userString) {
    return <Navigate to="/login" replace />;
  }

  const user = JSON.parse(userString);

  if (!allowedRoles.includes(user.role)) {
    if (user.role === "ADMIN") return <Navigate to="/guests" replace />;
    if (user.role === "CEREMONIALIST") return <Navigate to="/" replace />;

    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default PrivateRoute;
