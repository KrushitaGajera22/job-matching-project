import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Role } from "../types/auth";

function PublicRoute() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Outlet />;
  }

  switch (user.role) {
    case Role.ADMIN:
      return <Navigate to="/admin" replace />;

    case Role.RECRUITER:
      return <Navigate to="/recruiter" replace />;

    case Role.CANDIDATE:
      return <Navigate to="/candidate" replace />;

    default:
      return <Outlet />;
  }
}

export default PublicRoute;
