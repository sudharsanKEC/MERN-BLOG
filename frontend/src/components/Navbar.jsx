import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container d-flex justify-content-between align-items-center">
        <Link to="/blogs" className="navbar-brand">Blog App</Link>
        <ul className="navbar-nav">
          {user && (
            <li>
              <span style={{ padding: "0.5rem 1rem", color: "var(--gray-700)" }}>
                Hello, {user.name}
              </span>
            </li>
          )}
          <li>
            <Link to="/blogs" className="nav-link">Blogs</Link>
          </li>
          {user ? (
            <>
              <li>
                <Link to="/create" className="nav-link">Create</Link>
              </li>
              <li>
                <button onClick={logout} className="btn btn-danger" style={{ margin: 0 }}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="nav-link">Login</Link>
              </li>
              <li>
                <Link to="/signup" className="nav-link">Signup</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
