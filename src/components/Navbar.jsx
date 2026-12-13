import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
  }, [pathname]);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <nav className="navbar navbar-expand-md site-header">
      <div className="container-fluid px-4">
        <Link to="/" className="navbar-brand text-start">
          <span className="fw-bold fs-4">🌸 Bloom Basket</span>
          <small className="d-block">Where flowers blush and bloom</small>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <div className="navbar-nav ms-auto align-items-md-center gap-md-3">
            <NavLink to="/" className="nav-link">Home</NavLink>
            <NavLink to="/products" className="nav-link">Shop</NavLink>
            <NavLink to="/addproduct" className="nav-link">Add product</NavLink>
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
            {user ? (
              <>
                <span className="nav-link">👤 {user.username}</span>
                <button onClick={logout} className="btn btn-sm btn-outline-dark">Log out</button>
              </>
            ) : (
              <>
                <NavLink to="/signin" className="nav-link">Sign in</NavLink>
                <NavLink to="/signup" className="btn btn-sm btn-danger">Sign up</NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
