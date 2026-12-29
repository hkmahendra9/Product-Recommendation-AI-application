
import React from "react";

function FeedbackModal({
  feedbackType,
  selectedRating,
  setSelectedRating,
  feedbackText,
  setFeedbackText,
  onSubmit,
  onClose
}) {
  return (
    <div className="feedback-overlay">

      <div className="feedback-modal">

        {/* Close Button */}
        <button
          className="close-modal"
          type="button"
          onClick={onClose}
        >
          ×
        </button>

        {/* Positive Feedback */}
        {feedbackType === "up" ? (

          <>
            <h3>Rate this response</h3>

            <div className="star-rating">

              {[1, 2, 3, 4, 5].map(star => (

                <button
                  type="button"
                  key={star}
                  onClick={() => setSelectedRating(star)}
                  className={
                    star <= selectedRating ? "active" : ""
                  }
                >
                  ★
                </button>

              ))}

            </div>
          </>

        ) : (

          /* Negative Feedback */
          <>
            <h3>Provide Additional Feedback</h3>

            <textarea
              value={feedbackText}
              onChange={event =>
                setFeedbackText(event.target.value)
              }
              placeholder="Tell us what went wrong..."
            />
          </>

        )}

        {/* Submit Button */}
        <button
          type="button"
          className="feedback-submit"
          onClick={onSubmit}
        >
          Submit
        </button>

      </div>

    </div>
  );
}

export default FeedbackModal;
