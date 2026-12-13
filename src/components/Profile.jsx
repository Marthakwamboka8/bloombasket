import React, { useState } from "react";
import { supabase } from "../supabase";

const LABELS = { username: "Username", password: "Password", email: "Email", phone: "Phone number" };

const Profile = ({ profile, reload }) => {
  const [field, setField] = useState("");
  const [value, setValue] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState("start"); // start, code, newEmail
  const [message, setMessage] = useState("");

  const open = (f) => { setField(f); setValue(""); setCode(""); setStep("start"); setMessage(""); };
  const check = ({ error }) => { if (error) throw error; };
  const done = () => { open(""); setMessage("Saved."); reload(); };

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      if (field === "username") {
        const { error } = await supabase.from("profiles").update({ username: value }).eq("id", profile.id);
        if (error) throw new Error(error.code === "23505" ? "That username is already taken" : error.message);
        check(await supabase.auth.updateUser({ data: { username: value } }));
        done();
      } else if (step === "start") {
        check(await supabase.auth.signInWithOtp({ email: profile.email, options: { shouldCreateUser: false } }));
        setStep("code");
        setMessage(`Code sent to ${profile.email}`);
      } else if (step === "code") {
        check(await supabase.auth.verifyOtp({ email: profile.email, token: code, type: "email" }));
        if (field === "password") check(await supabase.auth.updateUser({ password: value }));
        if (field === "phone") check(await supabase.rpc("change_phone", { new_phone: value }));
        if (field === "email") {
          check(await supabase.auth.updateUser({ email: value }));
          setCode("");
          setStep("newEmail");
          return setMessage(`Now enter the code sent to ${value}`);
        }
        done();
      } else {
        check(await supabase.auth.verifyOtp({ email: value, token: code, type: "email_change" }));
        done();
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div>
      {Object.keys(LABELS).map((f) => (
        <div key={f} className="d-flex justify-content-between align-items-center border-bottom py-2">
          <span><b>{LABELS[f]}:</b> {f === "password" ? "••••••••" : profile[f] || "not set"}</span>
          <button className="btn btn-sm btn-outline-danger" onClick={() => open(f)}>Change</button>
        </div>
      ))}
      {field && (
        <form onSubmit={submit} className="mt-3">
          <input required className="form-control mb-2" placeholder={`New ${LABELS[field].toLowerCase()}`} value={value}
            disabled={step === "newEmail"} onChange={(e) => setValue(e.target.value)}
            type={field === "password" ? "password" : field === "email" ? "email" : "text"}
            minLength={field === "password" ? 6 : undefined}
            pattern={field === "username" ? "[A-Za-z0-9_]{3,20}" : undefined} />
          {step !== "start" && <input required className="form-control mb-2" placeholder="Code from your email" value={code} onChange={(e) => setCode(e.target.value.trim())} />}
          <button className="btn btn-danger">{field === "username" ? "Save" : step === "start" ? "Send code" : "Confirm"}</button>
        </form>
      )}
      <p className="mt-2" role="status">{message}</p>
    </div>
  );
};

export default Profile;
