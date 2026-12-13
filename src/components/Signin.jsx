import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

const Signin = () => {
  const navigate = useNavigate();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const { error } = await supabase.auth.setSession(data);
      if (error) throw error;
      navigate("/");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Sign in</h1>
        <p className="text-danger mb-2" role="alert">{error}</p>
        <form onSubmit={submit}>
          <input required className="form-control mb-3" placeholder="✉️ Email or username" value={login} onChange={(e) => setLogin(e.target.value)} />
          <input required type={show ? "text" : "password"} className="form-control mb-2" placeholder="🔒 Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <label className="d-block text-start mb-3"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password</label>
          <button className="btn btn-primary w-100" disabled={busy}>{busy ? "Please wait..." : "Sign in"}</button>
        </form>
        <p>No account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  );
};

export default Signin;
