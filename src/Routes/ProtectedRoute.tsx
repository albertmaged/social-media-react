import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { authContext } from "../Contexts/authContext";

type ProtectedRouteProps = {
  children: React.ReactNode;
};

// for authenticated users only, and used in Feed and Profile pages, if the user is not logged in, it will redirect to the SignIn page
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated } = useContext(authContext);

  return isAuthenticated ? <>{children}</> : <Navigate to="/auth/signin" />;
}
