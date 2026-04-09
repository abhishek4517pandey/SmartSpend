import React, { useState } from "react";

const suggestions = [
  "How much can I safely spend per day?",
  "Why do I always overspend on food?",
  "Give me tips to control online shopping.",
  "How should I plan a monthly student budget?"
];

const Chatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi! I’m your SmartSpend assistant. Ask me about budgeting, saving, or your spending habits."
    }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const newMessages = [...messages, { from: "user", text }];

    let reply =
      "I’m a simple assistant. Try asking about your food spending, monthly budget, or how to save.";

    if (/food|swiggy|zomato|mess/i.test(text)) {
      reply =
        "Food tends to be a big cost for students. Try setting a weekly food limit and using home-cooked meals 2–3 days a week.";
    } else if (/budget|allowance|limit/i.test(text)) {
      reply =
        "Start by setting a monthly budget, then split it into categories: food, travel, rent, fun. Watch your expenses against each category monthly.";
    } else if (/shopping|online|amazon|myntra/i.test(text)) {
      reply =
        "For online shopping, keep a monthly cap and add items to a wishlist. Wait 24 hours before buying. Many items will no longer feel urgent.";
    } else if (/save|savings|emergency/i.test(text)) {
      reply =
        "Aim to save at least 10–20% of your monthly allowance as an emergency fund. Treat savings as a fixed expense, not optional.";
    }

    setMessages([...newMessages, { from: "bot", text: reply }]);
    setInput("");
  };

  return (
    <div
      style={{
        position: "fixed",
        right: "1rem",
        bottom: "1rem",
        zIndex: 60
      }}
    >
      <div
        style={{
          width: "320px",
          maxHeight: "420px",
          background: "var(--card-bg)",
          borderRadius: "1rem",
          border: "1px solid var(--card-border)",
          boxShadow: "var(--card-shadow)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            padding: "0.6rem 0.8rem",
            borderBottom: "1px solid rgba(31,41,55,0.5)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "0.9rem"
          }}
        >
          <span>SmartSpend Assistant</span>
          <button className="secondary-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div
          style={{
            flex: 1,
            padding: "0.6rem 0.8rem",
            overflowY: "auto",
            fontSize: "0.85rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.4rem"
          }}
        >
          {messages.map((m, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: m.from === "bot" ? "flex-start" : "flex-end",
                maxWidth: "80%",
                padding: "0.4rem 0.6rem",
                borderRadius: "0.7rem",
                background:
                  m.from === "bot"
                    ? "rgba(15,23,42,0.9)"
                    : "var(--accent-grad)",
                color: m.from === "bot" ? "inherit" : "#111827"
              }}
            >
              {m.text}
            </div>
          ))}
        </div>

        <div
          style={{
            padding: "0.4rem 0.6rem",
            borderTop: "1px solid rgba(31,41,55,0.5)"
          }}
        >
          <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.4rem" }}>
            {suggestions.slice(0, 2).map((s, i) => (
              <button
                key={i}
                className="theme-toggle"
                style={{ fontSize: "0.7rem" }}
                onClick={() => setInput(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.4rem" }}>
            <input
              style={{ flex: 1 }}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button className="primary-button" onClick={handleSend}>
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;