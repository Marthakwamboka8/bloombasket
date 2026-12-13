import React from "react";
import { ContactForm } from "./Footer";

const Contact = () => (
  <div className="auth-page" style={{ background: "linear-gradient(rgba(255,182,193,.35), rgba(255,182,193,.35)), url(/images/carousel.avif) center/cover" }}>
    <div className="auth-box">
      <h1>Contact us</h1>
      <ContactForm />
    </div>
  </div>
);

export default Contact;
