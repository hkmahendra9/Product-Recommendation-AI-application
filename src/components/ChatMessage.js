
import React from "react";

import bot from "../assets/bot.png";
import person from "../assets/person.png";

function ChatMessage({
  message,
  responseFeedback,
  onOpenFeedback
}) {
  const isBot = message.sender === "bot";

  return (
    <div className="message-row">

      {/* User or Bot Avatar */}
      <img
        src={isBot ? bot : person}
        alt={message.sender}
        className="avatar"
      />

      <div className="message-card">

        {/* Sender Name */}
        <strong>
          {isBot
            ? "Product Recommendation AI"
            : "You"}
        </strong>

        {/* Message Text */}
        <p>{message.text}</p>

        {/* Individual Response Feedback */}
        {isBot && (

          <div className="response-feedback">

            <button
              type="button"
              onClick={() => onOpenFeedback(message.id, "up")}
              title="Good response"
            >
              👍
            </button>

            <button
              type="button"
              onClick={() => onOpenFeedback(message.id, "down")}
              title="Bad response"
            >
              👎
            </button>

            {responseFeedback[message.id] && (
              <span className="feedback-status">
                Feedback submitted
              </span>
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default ChatMessage;
