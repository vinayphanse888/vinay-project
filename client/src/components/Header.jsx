import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css"; // we'll make this simple CSS file

function Header() {
  const navigate = useNavigate();

  // Dummy authentication state (for demo)
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <img src="/logo.png" alt="Logo" />
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>

          {isAuthenticated ? (
            <>
              <Link to="/upload">Upload</Link>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
