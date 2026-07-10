import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Role } from "../types/auth";

type Props = {
  allowedRoles: Role[];
};

function RoleRoute({ allowedRoles }: Props) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    switch (user.role) {
      case Role.ADMIN:
        return <Navigate to="/admin" replace />;

      case Role.RECRUITER:
        return <Navigate to="/recruiter" replace />;

      case Role.CANDIDATE:
        return <Navigate to="/candidate" replace />;

      default:
        return <Navigate to="/login" replace />;
    }
  }

  return <Outlet />;
}

export default RoleRoute;
