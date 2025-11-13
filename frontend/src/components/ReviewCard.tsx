import React from "react";
import "../styles/review.css";

interface ReviewCardProps {
  name: string;
  rating: number;
  review: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ name, rating, review }) => {
  return (
    <div className="review-card">
      <div className="review-header">
        <span className="reviewer-name">{name}</span>
        <div className="stars">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={i < rating ? "star filled" : "star"}
            >
              ★
            </span>
          ))}
        </div>
      </div>
      <p className="review-text">{review}</p>
    </div>
  );
};

export default ReviewCard;
