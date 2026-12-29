
import { useMemo, useState } from "react";
import {
  Star,
  MessageSquare,
  TrendingUp,
  Users,
  Trash2,
  Send,
  ThumbsUp,
} from "lucide-react";
import { getStoredData, saveStoredData } from "../utils/storage";

const initialFeedback = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    rating: 5,
    satisfaction: "Very Satisfied",
    comment: "The support team resolved my laptop issue quickly. Great experience!",
    date: "2026-12-20",
  },
  {
    id: 2,
    name: "Priya Mehta",
    email: "priya@example.com",
    rating: 4,
    satisfaction: "Satisfied",
    comment: "Good support and helpful communication.",
    date: "2026-12-21",
  },
  {
    id: 3,
    name: "Karan Joshi",
    email: "karan@example.com",
    rating: 3,
    satisfaction: "Neutral",
    comment: "The issue was resolved, but it took longer than expected.",
    date: "2026-12-22",
  },
];

function Feedback() {
  const [feedbackList, setFeedbackList] = useState(() =>
    getStoredData("supportpro_feedback", initialFeedback)
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 5,
    satisfaction: "Very Satisfied",
    comment: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const averageRating = useMemo(() => {
    if (feedbackList.length === 0) return "0.0";

    const total = feedbackList.reduce(
      (sum, item) => sum + Number(item.rating),
      0
    );

    return (total / feedbackList.length).toFixed(1);
  }, [feedbackList]);

  const positiveFeedback = feedbackList.filter(
    (item) => item.rating >= 4
  ).length;

  const positivePercentage =
    feedbackList.length > 0
      ? Math.round((positiveFeedback / feedbackList.length) * 100)
      : 0;

  const updateForm = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return;
    }

    const newFeedback = {
      ...formData,
      id: Date.now(),
      rating: Number(formData.rating),
      date: new Date().toISOString().split("T")[0],
    };

    const updatedFeedback = [newFeedback, ...feedbackList];

    setFeedbackList(updatedFeedback);
    saveStoredData("supportpro_feedback", updatedFeedback);

    setFormData({
      name: "",
      email: "",
      rating: 5,
      satisfaction: "Very Satisfied",
      comment: "",
    });

    setSuccessMessage("Thank you! Your feedback has been submitted.");

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  const deleteFeedback = (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) {
      return;
    }

    const updatedFeedback = feedbackList.filter(
      (item) => item.id !== id
    );

    setFeedbackList(updatedFeedback);
    saveStoredData("supportpro_feedback", updatedFeedback);
  };

  return (
    <div className="page-content">
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Feedback & Surveys</h3>
        <p className="text-muted mb-0">
          Collect customer feedback and monitor satisfaction.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm feedback-stat-card">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted small mb-2">Total Responses</p>
                  <h3 className="fw-bold mb-0">{feedbackList.length}</h3>
                </div>
                <div className="feedback-stat-icon bg-danger-subtle text-danger">
                  <MessageSquare size={22} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm feedback-stat-card">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted small mb-2">Average Rating</p>
                  <h3 className="fw-bold mb-0">
                    {averageRating} <span className="text-warning">★</span>
                  </h3>
                </div>
                <div className="feedback-stat-icon bg-warning-subtle text-warning">
                  <Star size={22} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm feedback-stat-card">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted small mb-2">Positive Feedback</p>
                  <h3 className="fw-bold mb-0">{positivePercentage}%</h3>
                </div>
                <div className="feedback-stat-icon bg-success-subtle text-success">
                  <ThumbsUp size={22} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm feedback-stat-card">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted small mb-2">Satisfied Customers</p>
                  <h3 className="fw-bold mb-0">{positiveFeedback}</h3>
                </div>
                <div className="feedback-stat-icon bg-primary-subtle text-primary">
                  <Users size={22} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Feedback Form */}
        <div className="col-12 col-lg-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-1">Submit Feedback</h5>
              <p className="text-muted small mb-4">
                Share your experience with our support team.
              </p>

              {successMessage && (
                <div className="alert alert-success">
                  {successMessage}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={updateForm}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={updateForm}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Rate Your Experience
                  </label>

                  <div className="d-flex gap-2 feedback-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        className={`feedback-star ${
                          Number(formData.rating) >= star ? "active" : ""
                        }`}
                        onClick={() =>
                          setFormData({ ...formData, rating: star })
                        }
                        aria-label={`Rate ${star} out of 5`}
                      >
                        <Star size={27} fill="currentColor" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Satisfaction Level
                  </label>
                  <select
                    name="satisfaction"
                    className="form-select"
                    value={formData.satisfaction}
                    onChange={updateForm}
                  >
                    <option>Very Satisfied</option>
                    <option>Satisfied</option>
                    <option>Neutral</option>
                    <option>Dissatisfied</option>
                    <option>Very Dissatisfied</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Comments
                  </label>
                  <textarea
                    name="comment"
                    className="form-control"
                    rows="4"
                    placeholder="Tell us about your experience..."
                    value={formData.comment}
                    onChange={updateForm}
                  />
                </div>

                <button type="submit" className="btn btn-danger w-100">
                  <Send size={16} className="me-2" />
                  Submit Feedback
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Feedback List */}
        <div className="col-12 col-lg-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="fw-bold mb-1">Customer Reviews</h5>
                  <p className="text-muted small mb-0">
                    Recent customer responses
                  </p>
                </div>
                <TrendingUp className="text-danger" size={24} />
              </div>

              {feedbackList.length === 0 ? (
                <div className="text-center py-5">
                  <MessageSquare size={38} className="text-muted mb-3" />
                  <p className="text-muted">No feedback submitted yet.</p>
                </div>
              ) : (
                <div className="feedback-list">
                  {feedbackList.map((item) => (
                    <div className="feedback-item py-3" key={item.id}>
                      <div className="d-flex justify-content-between gap-3">
                        <div>
                          <h6 className="fw-bold mb-1">{item.name}</h6>
                          <p className="text-muted small mb-2">
                            {item.email}
                          </p>
                        </div>

                        <button
                          className="btn btn-sm btn-light text-danger"
                          onClick={() => deleteFeedback(item.id)}
                          title="Delete feedback"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="d-flex align-items-center gap-2 mb-2">
                        <div className="text-warning d-flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={14}
                              fill={
                                star <= item.rating
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                          ))}
                        </div>

                        <span className="badge bg-success-subtle text-success">
                          {item.satisfaction}
                        </span>
                      </div>

                      <p className="text-muted mb-2">
                        {item.comment || "No additional comments."}
                      </p>

                      <small className="text-muted">{item.date}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feedback;
