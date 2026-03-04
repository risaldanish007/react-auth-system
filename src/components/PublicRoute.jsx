import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;

  return !isAuthenticated() ? children : <Navigate to="/dashboard" replace />;
}