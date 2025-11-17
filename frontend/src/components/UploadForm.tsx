import React, { useState } from "react";
import "../styles/components.css";
import { validateReview } from "../utils/validateInput";
import type { ReviewResponse } from "../api/reviewApi";

interface UploadFormProps {
  onAnalyze: (text: string) => void;
  lastAnalysis?: ReviewResponse | null;
  loading?: boolean;
}

const UploadForm: React.FC<UploadFormProps> = ({ onAnalyze, lastAnalysis = null, loading = false }) => {
  const [reviewText, setReviewText] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  // Read saved reviews from localStorage to compute distribution/average
  const loadSavedReviews = () => {
    try {
      const raw = localStorage.getItem("savedReviews");
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {
      console.warn("Failed to parse saved reviews from localStorage", e);
    }
    return [];
  };

  const savedReviews = loadSavedReviews();
  const ratingCounts = [5, 4, 3, 2, 1].map((star) =>
    savedReviews.reduce((acc: number, r: any) => acc + (Number(r.rating) === star ? 1 : 0), 0)
  );
  const totalRatings = ratingCounts.reduce((a, b) => a + b, 0);
  const avgRating =
    totalRatings > 0
      ?
        // compute average from saved ratings
        (
          savedReviews.reduce((s: number, r: any) => s + (Number(r.rating) || 0), 0) / totalRatings
        )
      : 0;
  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = reviewText.trim();
    if (!trimmed) {
      setValidationError("Please enter a review before analyzing.");
      return;
    }

    if (!validateReview(trimmed)) {
      setValidationError(
        "Review doesn't look valid — please enter at least two words and avoid excessive symbols."
      );
      return;
    }

    // valid
    setValidationError(null);
    onAnalyze(trimmed);
    setReviewText("");
    closeModal();
  };

  return (
    <>
      <div className="rating-review-layout">
  <aside className="rating-panel analyze-panel fixed-left">
          {/* Customer reviews summary block (layout requested) */}
          <div className="customer-reviews-summary">
            <div className="customer-reviews-title">Customer reviews</div>

            <div className="cr-stars-row">
              <div className="cr-star-icons">
                {[...Array(5)].map((_, i) => {
                  const rawFill = Math.max(0, Math.min(1, (avgRating || 0) - i));
                  const fillPercent = Math.round(rawFill * 100);
                  const gradient = `linear-gradient(90deg, #ff9900 ${fillPercent}%, #e9ecef ${fillPercent}%)`;
                  return (
                    <span
                      key={i}
                      className={`cr-star`}
                      style={{
                        background: gradient,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      ★
                    </span>
                  );
                })}
              </div>
              <div className="cr-score">{totalRatings > 0 ? avgRating.toFixed(1) : "0.0"} out of 5</div>
            </div>

            <div className="cr-global">{totalRatings.toLocaleString()} global ratings</div>
          </div>

          <div className="rating-distribution">
            {[5, 4, 3, 2, 1].map((star, idx) => {
              const count = ratingCounts[idx];
              const pct = totalRatings > 0 ? Math.round((count / totalRatings) * 100) : 0;
              return (
                <div className="bar-row" key={star}>
                  <span className="bar-label">{star} star</span>
                  <div className="bar-track" aria-hidden>
                    <div className="bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="bar-pct">{pct}%</span>
                </div>
              );
            })}
          </div>

          
          <div className="faq-section">
            <div className="faq-item">
              <button
                type="button"
                className="faq-question"
                onClick={() => setShowCalc((s) => !s)}
                aria-expanded={showCalc}
              >
                How are ratings calculated?
                <span className={`faq-caret ${showCalc ? "open" : ""}`}>▾</span>
              </button>

              {showCalc && (
                <div className="faq-answer">
                  To calculate the overall star rating and percentage breakdown by star, we don’t use a simple average. Instead, our system considers things like how recent a review is and if the reviewer bought the item on Amazon. It also analyses reviews to verify trustworthiness.
                </div>
              )}
            </div>
          </div>

          {loading && <div className="result-box">Analyzing review...</div>}

          {lastAnalysis && !loading && (
            <div className="result-box">
              <h3>Analysis Result</h3>
              <p><strong>Predicted Rating:</strong> {Math.round(lastAnalysis.predicted_rating)} / 5</p>
              <p><strong>Message:</strong> {lastAnalysis.message}</p>
              {lastAnalysis.error && <p className="error-text">{lastAnalysis.error}</p>}
            </div>
          )}

          <div className="share-wrap" style={{ marginTop: 14, textAlign: 'center' }}>
            <div className="share-intro" style={{ marginBottom: 10, textAlign: 'left' }}>
              <div style={{ fontWeight: 700, color: '#131921' }}>Review this product</div>
              <div style={{ color: '#444', fontSize: '0.95rem' }}>Share your thoughts with other customers</div>
            </div>

            <button type="button" className="share-btn write-review" onClick={openModal}>
              Write a product review
            </button>
          </div>
        </aside>

        <main className="review-list-column">
         
        </main>
      </div>

      {isOpen && (
        <div
          className="modal-overlay"
          onClick={(e) => {
           
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="modal" role="dialog" aria-modal="true" aria-label="Submit a review">
            <button className="modal-close" onClick={closeModal} aria-label="Close">×</button>
            <h3 className="modal-title">Submit a Review</h3>
            <form onSubmit={handleSubmit}>
              <textarea
                value={reviewText}
                onChange={(e) => {
                  setReviewText(e.target.value);
                  setValidationError(null);
                }}
                placeholder="Paste or type a review here..."
                aria-label="Review text"
              />

              {validationError && <div className="input-error">{validationError}</div>}

              <div className="modal-actions">
                <button type="submit" className="analyze-btn">Analyze Review</button>
                <button type="button" className="cancel-btn" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default UploadForm;
