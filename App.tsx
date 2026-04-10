import React, { useEffect } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { submitFeedback, getFeedbacks, Feedback } from "./actions/feedback";
import { useOptimistic, useActionState } from "react";

export default function App() {
  // useActionState for server action
  const [formStatus, submitAction] = useActionState(async (prev, feedback: Feedback) => {
    await submitFeedback(feedback);
    return { pending: false };
  }, { pending: false });

  // useOptimistic for feedback list
  const [optimisticFeedbacks, addOptimisticFeedback] = useOptimistic<Feedback[]>([], (state, feedback) => [feedback, ...state]);

  // Load feedbacks on mount
  useEffect(() => {
    getFeedbacks().then((data) => {
      addOptimisticFeedback(() => data);
    });
    // eslint-disable-next-line
  }, []);

  const handleSubmit = async (feedback: Feedback) => {
    addOptimisticFeedback(feedback);
    await submitAction(feedback);
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", padding: 16 }}>
      <h1 style={{ textAlign: "center", color: "#6200ee" }}>Smart Feedback App</h1>
      <FeedbackForm onSubmit={handleSubmit} formStatus={formStatus} />
      <FeedbackList feedbacks={optimisticFeedbacks} />
    </div>
  );
}
