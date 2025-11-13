import React, { useState } from "react";
import "../styles/components.css";

interface UploadFormProps {
  onAnalyze: (text: string) => void;
}

const UploadForm: React.FC<UploadFormProps> = ({ onAnalyze }) => {
  const [reviewText, setReviewText] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewText.trim()) {
      onAnalyze(reviewText);
      setReviewText(""); 
      closeModal();
    }
  };

  return (
    <>
      <div className="rating-review-layout">
  <aside className="rating-panel analyze-panel fixed-left">
          <div className="avg-rating">
            <div className="avg-number">4.4</div>
            <div className="avg-out-of">out of 5</div>
            <div className="avg-stars">★★★★★</div>
          </div>

          <div className="rating-distribution">
            {[5, 4, 3, 2, 1].map((star, idx) => {
              const pct = [56, 18, 12, 8, 6][idx];
              return (
                <div className="bar-row" key={star}>
                  <span className="bar-label">{star}★</span>
                  <div className="bar-track" aria-hidden>
                    <div className="bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="bar-pct">{pct}%</span>
                </div>
              );
            })}
          </div>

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
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Paste or type a review here..."
                aria-label="Review text"
              />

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
