import React from "react";
import "../styles/review.css";

interface ReviewCardProps {
  name?: string;
  rating?: number;
  title?: string; // heading taken from modal input
  date?: string; // e.g. "Reviewed in India on 11 November 2025"
  attrs?: string[]; // e.g. ["Colour: Starry Black", "Size: 4GB+128GB", "Verified Purchase"]
  review: string;
  helpfulCount?: number;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  name = "Rahul C",
  rating = 5,
  title,
  date = "Reviewed in India on 11 November 2025",
  review,
  helpfulCount = 0,
}) => {
  // avatar image (dummy). Use ui-avatars to generate a simple placeholder image.
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&size=64&background=ddd&color=333&rounded=true`;

  return (
    <div className="review-card">
      <div className="review-header">
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <img className="avatar" src={avatarUrl} alt={`${name} avatar`} aria-hidden />
          <div>
            <div className="reviewer-name">{name}</div>
            {/* display only the date portion (no time). Support strings like 'Reviewed in India on 11 November 2025' or ISO dates */}
            <div className="review-meta">
              {(() => {
                if (!date) return "";
                const onIndex = date.indexOf("on ");
                if (onIndex !== -1) return date.slice(onIndex + 3);
                // try ISO-ish date
                const parsed = new Date(date);
                if (!isNaN(parsed.getTime())) {
                  return parsed.toLocaleDateString(undefined, {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  });
                }
                return date;
              })()}
            </div>

            <div className="stars" aria-hidden>
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < rating ? "star filled" : "star"}>★</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {title && <h4 className="review-title">{title}</h4>}

      <p className="review-text">{review}</p>

      <div className="review-footer">
        <div className="review-actions">
          <button className="helpful-btn">Helpful</button>
          <button className="report-btn">Report</button>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
