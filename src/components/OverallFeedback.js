
import React from "react";

function OverallFeedback({
  overallRating,
  setOverallRating,
  overallComment,
  setOverallComment,
  overallSubmitted,
  onSubmit
}) {
  return (
    <div className="overall-feedback">

      {!overallSubmitted ? (

        <>
          <h3>How was your overall experience?</h3>

          <p>
            Please rate our product recommendation AI.
          </p>

          {/* Star Rating */}
          <div className="overall-stars">

            {[1, 2, 3, 4, 5].map(star => (

              <button
                type="button"
                key={star}
                onClick={() => setOverallRating(star)}
                className={
                  star <= overallRating ? "active" : ""
                }
              >
                ★
              </button>

            ))}

          </div>

          {/* Written Feedback */}
          <h4>Share your feedback</h4>

          <textarea
            placeholder="Tell us about your experience..."
            value={overallComment}
            onChange={event =>
              setOverallComment(event.target.value)
            }
          />

          {/* Submit */}
          <button
            type="button"
            className="overall-submit"
            onClick={onSubmit}
          >
            Submit Feedback
          </button>

        </>

      ) : (

        <h3>Thank you for your feedback!</h3>

      )}

    </div>
  );
}

export default OverallFeedback;
