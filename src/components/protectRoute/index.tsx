import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../Store";
import { Access_Token_Field } from "../../utils/common";
import Cookies from "js-cookie";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string;
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user } = useSelector((state: RootState) => state.profile);
  const token = Cookies.get(Access_Token_Field)

  if (!token) {
    return <Navigate to="/" />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/"  />;
  }

  return <>{children}</>;;
}
