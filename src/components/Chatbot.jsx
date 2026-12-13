import React, { useEffect, useRef, useState } from "react";

const GREETING = { role: "assistant", content: "Hi 👋 I’m your shopping assistant. Ask me anything!" };

const bubble = (mine) => ({
  alignSelf: mine ? "flex-end" : "flex-start",
  maxWidth: "85%",
  padding: "10px 14px",
  borderRadius: 14,
  background: mine ? "#007bff" : "#eee",
  color: mine ? "white" : "black",
  textAlign: "left",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
});

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy, open]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "I couldn’t reply just now. Please try again." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        className="flower-chat-btn"
        onClick={() => setOpen(!open)}
        style={{ position: "fixed", bottom: 20, right: 20, zIndex: 1000 }}
      >
        {open ? "Close chat" : "🌸 Chat with us"}
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: 90,
            right: 20,
            width: "min(440px, calc(100vw - 40px))",
            height: "min(640px, calc(100vh - 120px))",
            background: "white",
            border: "1px solid #ddd",
            borderRadius: 16,
            boxShadow: "0 12px 32px rgba(0,0,0,0.18)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 1000,
            fontSize: 17,
          }}
        >
          <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={bubble(m.role === "user")}>{m.content}</div>
            ))}
            {busy && <div style={bubble(false)}>Typing…</div>}
            <div ref={endRef} />
          </div>

          <form onSubmit={handleSend} style={{ display: "flex", gap: 8, padding: 12, borderTop: "1px solid #ddd" }}>
            <input
              className="form-control"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              aria-label="Your message"
            />
            <button type="submit" className="btn btn-primary" disabled={busy}>Send</button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
