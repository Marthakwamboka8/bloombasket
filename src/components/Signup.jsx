import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", phone: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const strength = form.password.length < 6 ? "too short" : form.password.length < 8 ? "medium" : "strong";

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      const { username, email, password, phone } = form;
      const taken = await supabase.rpc("username_taken", { name: username });
      if (taken.error) throw taken.error;
      if (taken.data) throw new Error("That username is already taken");

      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username, phone } } });
      if (error) throw error;
      // With email confirmation on, an existing email returns a user with no identities
      if (data.user?.identities?.length === 0) throw new Error("An account with that email already exists");
      if (data.session) return navigate("/");
      setSuccess("Account created. Check your email to confirm it.");
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Sign up</h1>
        <p className="text-danger mb-2" role="alert">{error}</p>
        <p className="text-success mb-2">{success}</p>
        <form onSubmit={submit}>
          <input required pattern="[A-Za-z0-9_]{3,20}" title="3 to 20 letters, numbers or _" className="form-control mb-2" placeholder="👤 Username" value={form.username} onChange={set("username")} />
          <input required type="email" className="form-control mb-2" placeholder="✉️ Email" value={form.email} onChange={set("email")} />
          <input required minLength={6} type={show ? "text" : "password"} className="form-control mb-1" placeholder="🔒 Password" value={form.password} onChange={set("password")} />
          {form.password && <small className="d-block text-start">Password strength: {strength}</small>}
          <label className="d-block text-start mb-2"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password</label>
          <input type="tel" className="form-control mb-3" placeholder="📞 Phone" value={form.phone} onChange={set("phone")} />
          <button className="btn btn-primary w-100" disabled={busy}>{busy ? "Please wait..." : "Sign up"}</button>
        </form>
        <p>Already have an account? <Link to="/signin">Sign in</Link></p>
      </div>
    </div>
  );
};

export default Signup;
