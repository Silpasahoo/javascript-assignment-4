import React, { useState, useRef, useEffect } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="button-primary" disabled={pending}>
      {pending ? "Submitting..." : "Submit your feedback"}
    </button>
  );
}

export default function FeedbackForm({ formAction, state }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [nameInputValue, setNameInputValue] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const formRef = useRef(null);


  useEffect(() => {
    if (state?.success && formRef.current) {
      formRef.current.reset();
      setRating(0);
      setNameInputValue("");
      setShowSuccess(true);

      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <div className="glass-panel">
      <form action={formAction} ref={formRef}>
        <input type="hidden" name="rating" value={rating} />

        {showSuccess && (
          <div style={{ color: "#10b981", marginBottom: 16, textAlign: "center", fontWeight: 500, fontSize: "0.9rem" }}>
            Successfully submitted!
          </div>
        )}

        <div className="form-group">
          <label style={{ display: "block", marginBottom: 8, color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: 200 }}>
            {nameInputValue ? `Hello, ${nameInputValue} 👋` : "FULL NAME"} <span style={{ color: "var(--danger)" }}>*</span>
          </label>
          <input
            type="text"
            name="name"
            className="form-input"
            placeholder="Enter your full name"
            value={nameInputValue}
            onChange={(e) => setNameInputValue(e.target.value)}
          />
          {state?.errors?.name && (
            <div style={{ color: "var(--danger)", fontSize: "0.85rem", marginTop: 6, fontWeight: 200 }}>
              {state.errors.name}
            </div>
          )}
        </div>

        <div className="form-group">
          <label style={{ display: "block", marginBottom: 8, color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: 200 }}>
            FEEDBACK MESSAGE <span style={{ color: "var(--danger)" }}>*</span>
          </label>
          <textarea
            className="form-textarea"
            name="text"
            placeholder="Share your Feedback."
          />
          {state?.errors?.text && (
            <div style={{ color: "var(--danger)", fontSize: "0.85rem", marginTop: 6, fontWeight: 200 }}>
              {state.errors.text}
            </div>
          )}
        </div>

        <label style={{ display: "block", marginBottom: -4, color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: 200, textAlign: "center" }}>
          Rating: {rating}/5 <span style={{ color: "var(--danger)" }}>*</span>
        </label>
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`star ${(hoverRating || rating) >= star ? 'active' : ''}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
            >
              ★
            </span>
          ))}
        </div>
        {state?.errors?.rating && (
          <div style={{ color: "var(--danger)", fontSize: "0.85rem", marginTop: -10, marginBottom: 16, textAlign: "center", fontWeight: 200 }}>
            {state.errors.rating}
          </div>
        )}

        <SubmitButton />
      </form>
    </div>
  );
}
