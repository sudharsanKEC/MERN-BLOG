import { useAuth } from "./context/AuthContext";

const Test = () => {
  const { user } = useAuth();
  return <div>{user ? user.name : "Not logged in"}</div>;
};

export default Test;
