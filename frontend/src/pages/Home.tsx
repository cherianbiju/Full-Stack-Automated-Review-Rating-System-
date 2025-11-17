import React, { useState, useEffect } from "react";
import UploadForm from "../components/UploadForm";
import "../styles/components.css";
import ReviewCard from "../components/ReviewCard";
import { predictReview} from "../api/reviewApi";
import type { ReviewResponse } from "../api/reviewApi";


type ReviewItem = {
  name: string;
  rating: number;
  review: string;
  note?: string;
  created_at?: string;
};

// We'll persist user-submitted analyses in localStorage so "previous reviews"
// are available between page reloads without changing the backend.
const SAVED_REVIEWS_KEY = "savedReviews";

const Home: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [lastAnalysis, setLastAnalysis] = useState<ReviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  // FAQ toggle moved into UploadForm; keeping this state removed.

  const handleAnalyze = async (text: string) => {
    setLoading(true);
    try {
      const res = await predictReview(text);
      setLastAnalysis(res);

      // Use the predicted rating (rounded to nearest int) when displaying the review
      const predictedRating = Math.max(1, Math.min(5, Math.round(res.predicted_rating)));

      // format today's date like: "Reviewed in India on 17 November 2025"
      const now = new Date();
      const month = now.toLocaleString("en-GB", { month: "long" });
      const day = now.getDate();
      const year = now.getFullYear();
      const created_at = `Reviewed in India on ${day} ${month} ${year}`;

      const newReview: ReviewItem = {
        name: "You",
        rating: predictedRating,
        review: text,
        note: res.message,
        created_at,
      };

      // Update state and persist to localStorage so previous reviews are available
      setReviews((prev) => {
        const next = [newReview, ...prev];
        try {
          localStorage.setItem(SAVED_REVIEWS_KEY, JSON.stringify(next));
        } catch (e) {
          console.warn("Failed to save reviews to localStorage", e);
        }
        return next;
      });
    } catch (err) {
      console.error("Error analyzing review:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load saved reviews from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_REVIEWS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ReviewItem[];
        if (Array.isArray(parsed)) setReviews(parsed);
      }
    } catch (e) {
      console.warn("Failed to load saved reviews", e);
    }
  }, []);

  return (
    <div className="home-container">
      <div className="home-grid">
        <aside className="tools-column">
          <div className="analyze-panel">
            <UploadForm onAnalyze={handleAnalyze} lastAnalysis={lastAnalysis} loading={loading} />
          </div>
        </aside>

        <section className="reviews-column">
          <h2 className="section-title">Customers Say</h2>

          {/* FAQ moved into the left rating panel (UploadForm) */}
          {reviews.map((r, idx) => (
            <div key={idx}>
              <ReviewCard name={r.name} rating={r.rating} review={r.review} date={r.created_at} />
              {r.note && r.note !== "Prediction successful" && (
                <div className="review-note">{r.note}</div>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Home;
