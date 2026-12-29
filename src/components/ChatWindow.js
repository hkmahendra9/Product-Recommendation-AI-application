
import React from "react";

import bot from "../assets/bot.png";

import ProductSelection from "./ProductSelection";
import ChatMessage from "./ChatMessage";
import OverallFeedback from "./OverallFeedback";

function ChatWindow({
  messages,
  products,
  onSelectProduct,
  responseFeedback,
  onOpenFeedback,
  stage,
  overallRating,
  setOverallRating,
  overallComment,
  setOverallComment,
  overallSubmitted,
  onSubmitOverallFeedback
}) {
  return (
    <section className="chat-container">

      {messages.length === 0 ? (

        // WELCOME SCREEN
        <div className="welcome-section">

          <h2>
            Hi, Please tell me what you want?
          </h2>

          <img
            src={bot}
            alt="Chatbot"
            className="bot-image"
          />

          <ProductSelection
            products={products}
            onSelectProduct={onSelectProduct}
          />

        </div>

      ) : (

        // CHAT MESSAGES
        <div className="messages">

          {messages.map(message => (

            <ChatMessage
              key={message.id}
              message={message}
              responseFeedback={responseFeedback}
              onOpenFeedback={onOpenFeedback}
            />

          ))}

          {/* OVERALL FEEDBACK */}
          {stage === "completed" && (

            <OverallFeedback
              overallRating={overallRating}
              setOverallRating={setOverallRating}
              overallComment={overallComment}
              setOverallComment={setOverallComment}
              overallSubmitted={overallSubmitted}
              onSubmit={onSubmitOverallFeedback}
            />

          )}

        </div>

      )}

    </section>
  );
}

export default ChatWindow;
