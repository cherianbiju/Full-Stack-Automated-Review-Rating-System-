import React, { useState } from "react";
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
};

const initialReviews: ReviewItem[] = [
  {
    name: "John D.",
    rating: 5,
    review: "Absolutely love this product! Works better than expected.",
  },
  {
    name: "Sarah L.",
    rating: 4,
    review: "Good quality overall, but the packaging could be improved.",
  },
  {
    name: "Mike K.",
    rating: 3,
    review: "Average experience. Not too bad, not great either.",
  },
];

const Home: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [lastAnalysis, setLastAnalysis] = useState<ReviewResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (text: string) => {
    setLoading(true);
    try {
      const res = await predictReview(text);
      setLastAnalysis(res);

      // Use the predicted rating (rounded to nearest int) when displaying the review
      const predictedRating = Math.max(1, Math.min(5, Math.round(res.predicted_rating)));

      const newReview: ReviewItem = {
        name: "You",
        rating: predictedRating,
        review: text,
        note: res.message,
      };

      setReviews((prev) => [newReview, ...prev]);
    } catch (err) {
      console.error("Error analyzing review:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <div className="home-grid">
        <aside className="tools-column">
          <div className="analyze-panel">
            <h2 className="section-title">Customer Review</h2>
            <UploadForm onAnalyze={handleAnalyze} />

            {loading && <div className="result-box">Analyzing review...</div>}

            {lastAnalysis && !loading && (
              <div className="result-box">
                <h3>Analysis Result</h3>
                <p><strong>Predicted Rating:</strong> {Math.round(lastAnalysis.predicted_rating)} / 5</p>
                <p><strong>Message:</strong> {lastAnalysis.message}</p>
                {lastAnalysis.error && <p className="error-text">{lastAnalysis.error}</p>}
              </div>
            )}
          </div>
        </aside>

        <section className="reviews-column">
          <h2 className="section-title">Customers Say</h2>
          {reviews.map((r, idx) => (
            <div key={idx}>
              <ReviewCard name={r.name} rating={r.rating} review={r.review} />
              {r.note && <div className="review-note">{r.note}</div>}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Home;
