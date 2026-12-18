import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { authContext } from "../Contexts/authContext";

type GuestRouteProps = {
  children: React.ReactNode;
};

// for guest users only, and used in SignIn and SignUp pages, if the user is already logged in, it will redirect to the home page
export default function GuestRoute({ children }: GuestRouteProps) {
  const { isAuthenticated } = useContext(authContext);

  return isAuthenticated ? <Navigate to="/" /> : children;
}
