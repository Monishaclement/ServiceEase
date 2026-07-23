import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await api.post("/auth/logout"); } catch { /* JWT logout is handled in the browser. */ }
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="brand"><span>Service</span>Ease</Link>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          {user && <NavLink to="/my-bookings">My Bookings</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/profile" className="user-link">{user.name.split(" ")[0]}</Link>
              <button className="button button-small button-ghost" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="button button-small">Join now</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

