import React, { useState, useEffect } from "react";
import botImg from "../assets/Bot-img.png";
import ChatMessage from "./ChatMessage";
import { analyse } from "../calcu";

export default function ChatBot() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("messages");
    return saved
      ? JSON.parse(saved)
      : [{ message: "Hii! May I know your name?" }];
  });

  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  const onSend = async () => {
  if (!text.trim()) return;

  let list = [...messages, { message: text, user: true }];

  if (list.length > 2) {
    const response = await analyse(text);   
    list = [...list, { message: response }];
  } else {
    list = [
      ...list,
      { message: `Hi, ${text}` },
      { message: `How can I help you?` },
    ];
  }

  setMessages(list);
  setText("");
};

  useEffect(() => {
    setTimeout(() => {
      const el = document.querySelector("#ownership");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [messages]);

  const clearChat = () => {
    setMessages([{ message: "Hii! May I know your name?" }]);
    localStorage.removeItem("messages");
  };

  return (
    <div>
      <div className="whole d-flex align-items-center">
        <div className="me-2">
          <img
            src={botImg}
            alt="bot"
            height={200}
            width={200}
            className="rounded-circle"
          />
        </div>
        <h2 className="text">Welcome!  I'm your Bot</h2>
      </div>

      <div className="Messagess mt-6">
        <div className="chats fs-6">
          {messages.map((data, index) => (
            <ChatMessage key={index} {...data} />
          ))}
        </div>

        <div className="d-flex m-2">
          <input
            type="text"
            className="form-control"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSend();
            }}
          />

          <button className="but btn-primary ms-2" onClick={onSend}>
            Send
          </button>
          <button className="btn btn-danger ms-2" onClick={clearChat}>
            Clear
          </button>
        </div>

        <div id="ownership" className="text-secondary mt-3 fs-6">
          Powered by Umaya
        </div>
      </div>
    </div>
  );
}
