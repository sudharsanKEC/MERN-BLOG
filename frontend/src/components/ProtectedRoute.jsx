import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <p>You must be logged in</p>;
  }

  return children;
};

export default ProtectedRoute;
