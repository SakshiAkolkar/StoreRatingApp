import React from "react";
import { Link } from "react-router-dom";

function Navbar() {

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">

        <Link
          className="navbar-brand"
          to="/stores"
        >
          Store Rating App
        </Link>

        <div>

          <Link
            className="btn btn-light me-2"
            to="/login"
          >
            Login
          </Link>

          <Link
            className="btn btn-success me-2"
            to="/register"
          >
            Register
          </Link>

          <button
            className="btn btn-danger"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;