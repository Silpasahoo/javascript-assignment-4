import React from "react";

export default function FeedbackList({ feedbacks }) {
  return (
    <div className="glass-panel">
      <h2 style={{ marginTop: 0, marginBottom: 20, fontSize: "1.5rem", fontWeight: 600 }}>Recent Feedback</h2>
      
      {(!feedbacks || feedbacks.length === 0) ? (
        <div className="empty-state">
          <div className="empty-state-icon">💭</div>
          <p>No feedback yet. Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="feedback-list-container">
          {feedbacks.map((item, idx) => (
            <div key={idx} className="feedback-item" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="feedback-header">
                <div className="feedback-name">{item.name}</div>
                <div className="feedback-rating">
                  ★ {item.rating}
                </div>
              </div>
              <div className="feedback-text">{item.text}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
