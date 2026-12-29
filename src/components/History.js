
import React, { useState } from "react";

function History({ theme }) {

  // LOAD SAVED CONVERSATIONS
  const [conversations] = useState(() => {
    try {
      const saved = localStorage.getItem("savedConversations");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // RATING FILTER
  const [filterRating, setFilterRating] = useState("all");

  // FILTER CONVERSATIONS
  const filteredConversations = conversations.filter(
    conversation => {
      if (filterRating === "all") {
        return true;
      }

      return conversation.rating === Number(filterRating);
    }
  );

  return (
    <div className={`history-page ${theme}`}>

      <h2>Previous Suggestions</h2>

      {/* RATING FILTER */}
      <div className="history-filter">

        <label htmlFor="rating-filter">
          Filter by rating
        </label>

        <select
          id="rating-filter"
          value={filterRating}
          onChange={event =>
            setFilterRating(event.target.value)
          }
        >
          <option value="all">All Ratings</option>
          <option value="1">1 Star</option>
          <option value="2">2 Stars</option>
          <option value="3">3 Stars</option>
          <option value="4">4 Stars</option>
          <option value="5">5 Stars</option>
        </select>

      </div>

      {/* CONVERSATION LIST */}
      {filteredConversations.length === 0 ? (

        <p>No previous conversations found.</p>

      ) : (

        <div className="history-list">

          {filteredConversations.map(conversation => (

            <div
              className="history-card"
              key={conversation.id}
            >

              <h3>
                Conversation #{conversation.id}
              </h3>

              <small>
                {new Date(conversation.date).toLocaleString()}
              </small>

              {/* MESSAGES */}
              {conversation.messages.map(message => {

                const feedback =
                  conversation.responseFeedback?.[message.id];

                return (
                  <div
                    className="history-message"
                    key={message.id}
                  >

                    <strong>
                      {message.sender === "user"
                        ? "You"
                        : "Product Recommendation AI"}
                    </strong>

                    <p>{message.text}</p>

                    {/* INDIVIDUAL FEEDBACK */}
                    {message.sender === "bot" && feedback && (

                      <div className="history-response-feedback">

                        {feedback.type === "up" ? (
                          <>
                            <p>
                              <strong>Response Feedback:</strong>{" "}
                              👍 Positive
                            </p>

                            <p>
                              <strong>Rating:</strong>{" "}
                              {"⭐".repeat(feedback.rating || 0)}
                            </p>
                          </>
                        ) : (
                          <>
                            <p>
                              <strong>Response Feedback:</strong>{" "}
                              👎 Negative
                            </p>

                            <p>
                              <strong>Comment:</strong>{" "}
                              {feedback.comment || "No comment provided"}
                            </p>
                          </>
                        )}

                      </div>

                    )}

                  </div>
                );
              })}

              {/* OVERALL RATING */}
              <p>
                <strong>Overall Rating:</strong>{" "}
                {conversation.rating
                  ? "⭐".repeat(conversation.rating)
                  : "Not rated"}
              </p>

              {/* OVERALL COMMENT */}
              <p>
                <strong>Feedback:</strong>{" "}
                {conversation.comment || "No feedback provided"}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default History;
