import React, { useState } from "react";
import { Linkedin } from "react-bootstrap-icons";

// Put the real social media links here
const SOCIALS = [
  { name: "Facebook", icon: "/images/fb.png", url: "https://www.facebook.com/profile.php?id=100092293096559" },
  { name: "Instagram", icon: "/images/in.png", url: "https://www.instagram.com/onwongakwamboka/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/martha-onwong%E2%80%99a-918643439/" },
];
const CONTACT_EMAIL = "marthaonwonga8@gmail.com";

export const ContactForm = () => {
  const [status, setStatus] = useState("");

  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus("Sending...");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: form.email.value,
          message: form.message.value,
          _subject: "New message from Bloom Basket",
        }),
      });
      const data = await res.json();
      if (String(data.success) !== "true") throw new Error(data.message);
      setStatus("Message sent. We will get back to you.");
      form.reset();
    } catch (err) {
      setStatus(`Not sent: ${err.message}`);
    }
  };

  return (
    <>
      <form onSubmit={send}>
              <input name="email" type="email" required placeholder="Enter your email" className="form-control mb-2" />
              <textarea name="message" required placeholder="Leave a comment" className="form-control mb-2"></textarea>
              <button type="submit" className="btn btn-outline-danger" disabled={status === "Sending..."}>Send message</button>
            </form>
            <p className="mt-2 mb-0" role="status">{status}</p>
    </>
  );
};

const Footer = () => {
  return (
    <section id="contact" className="bg-dark text-white text-center p-4">
      <div className="container-fluid">
        <div className="d-flex flex-wrap">
          <div className="col-12 col-md-4 p-2">
            <h3>About us</h3>
            <p>Brighten someone’s day with fresh, handpicked blooms! 🌸 We create custom arrangements for birthdays, weddings and every special moment.</p>
          </div>
          <div className="col-12 col-md-4 p-2">
            <h3>Contact us</h3>
            <ContactForm />
          </div>
          <div className="col-12 col-md-4 p-2">
            <h3>Stay connected</h3>
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="mx-1">
                {s.icon ? <img src={s.icon} alt={s.name} width="48" height="48" /> : <Linkedin size={46} color="white" aria-label={s.name} />}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
