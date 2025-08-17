import React from "react";

export default function ChatMessage(props) {
  return (
    <div className={`d-flex ${props.user ? "justify-content-end" : ""}`}>
      {props.user ? (
        <span className="message-right">
          <span className="message-text">{props.message}</span>
          <i className="icon bi bi-person-fill"></i>
        </span>
      ) : (
        <span className="message-left">
          <i className="icon bi bi-chat-dots-fill"></i>
          <span className="message-text">{props.message}</span>
        </span>
      )}
    </div>
  );
}
