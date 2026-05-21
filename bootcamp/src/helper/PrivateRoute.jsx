import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = sessionStorage.getItem("token");

  // 🔐 Not logged in → go to login
  if (!token) {
    return <Navigate to="/Signin" replace />;
  }

  return children;
};

export default PrivateRoute;
