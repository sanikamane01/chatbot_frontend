import React, { useState, useEffect, useRef } from "react";
import "./Chat.css";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatBoxRef = useRef(null);

  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    if (msg.includes("hello") || msg.includes("hi")) return "Hello! How can I help you?";
    if (msg.includes("how are you")) return "I'm good, thank you! 😊";
    if (msg.includes("time")) return `Current time is ${new Date().toLocaleTimeString()}`;
    return "Sorry, I didn't understand that. Can you rephrase?";
  };

  const handleSend = (text) => {
    if (!text || text.trim() === "") return;

    const userMsg = { sender: "You", text, time: new Date().toLocaleTimeString() };
    setChat((prev) => [...prev, userMsg]);
    setMessage("");

    setIsTyping(true);
    setTimeout(() => {
      const botMsg = { sender: "Bot", text: getBotResponse(text), time: new Date().toLocaleTimeString() };
      setChat((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickReply = (text) => handleSend(text);

  useEffect(() => {
    chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
  }, [chat, isTyping]);

  return (
    <div className="chat-container">
      <h2>Chatbot</h2>
      <div className="chat-box" ref={chatBoxRef}>
        {chat.map((msg, index) => (
          <div key={index} className={`chat-message ${msg.sender === "You" ? "user" : "bot"}`}>
            <div className="message-header">
              <strong>{msg.sender}</strong> <span className="time">{msg.time}</span>
            </div>
            <div className="message-text">{msg.text}</div>
          </div>
        ))}
        {isTyping && (
          <div className="chat-message bot">
            <div className="message-text typing">Bot is typing...</div>
          </div>
        )}
      </div>

      <div className="quick-replies">
        <button onClick={() => handleQuickReply("Hello")}>Hello</button>
        <button onClick={() => handleQuickReply("How are you?")}>How are you?</button>
        <button onClick={() => handleQuickReply("Time")}>Time</button>
        <button onClick={() => handleQuickReply("😊")}>😊</button>
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          onKeyDown={(e) => e.key === "Enter" && handleSend(message)}
        />
        <button onClick={() => handleSend(message)}>Send</button>
      </div>
    </div>
  );
}
