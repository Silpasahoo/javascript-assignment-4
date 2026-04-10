// actions/feedback.js

let feedbacks = [];

export async function submitFeedback(currentState, formData) {
  // Simulate network delay
  await new Promise((res) => setTimeout(res, 800));

  const name = formData.get("name")?.trim();
  const text = formData.get("text")?.trim();
  const rating = Number(formData.get("rating"));

  const errors = {};
  if (!name) errors.name = "Full Name is required.";
  if (!text) errors.text = "Feedback message is required.";
  if (rating === 0) errors.rating = "Please select a rating.";

  if (Object.keys(errors).length > 0) {
    return { ...currentState, errors, success: false };
  }

  const newFeedback = { name, text, rating };
  feedbacks = [newFeedback, ...feedbacks];

  return { feedbacks: [...feedbacks], errors: null, success: true };
}

export async function getFeedbacks() {
  return [...feedbacks];
}
