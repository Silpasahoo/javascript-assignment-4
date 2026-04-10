import { useActionState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { submitFeedback } from "./actions/feedback";
import "./index.css";

function App() {
  const [state, submitAction] = useActionState(submitFeedback, { feedbacks: [], error: null, success: false });

  return (
    <div className="container">
      <h1 className="app-title"> Feedback Form </h1>
      <div className="horizontal-layout">
        <FeedbackForm formAction={submitAction} state={state} />
        <FeedbackList feedbacks={state.feedbacks} />
      </div>
    </div>
  );
}

export default App;