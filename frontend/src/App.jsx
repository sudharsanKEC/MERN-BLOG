import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Blogs from "./pages/Blogs";
import CreateBlog from "./pages/CreateBlog";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";

function App() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/blogs" />} />

        <Route path="/blogs" element={<Blogs />} />

        <Route
          path="/login"
          element={user ? <Navigate to="/blogs" /> : <Login />}
        />

        <Route
          path="/signup"
          element={user ? <Navigate to="/blogs" /> : <Signup />}
        />

        <Route
          path="/create"
          element={user ? <CreateBlog /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
}

export default App;
