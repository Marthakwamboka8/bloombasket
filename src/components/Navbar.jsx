import { supabase } from "../supabase";
import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    localStorage.removeItem("user"); // sign-in from the old server
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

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
                <NavLink to="/dashboard" className="nav-link">👤 {user.user_metadata.username}</NavLink>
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
