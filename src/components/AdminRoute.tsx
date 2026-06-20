import { Navigate } from "react-router-dom";

export default function AdminRoute({
  children,
}: {
  children: React.ReactNode;
}) {

  const token = localStorage.getItem("token");

  const roles = JSON.parse(
    localStorage.getItem("roles") || "[]"
  );

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (!roles.includes("ADMIN")) {
    return <Navigate to="/shop" />;
  }

  return children;
}