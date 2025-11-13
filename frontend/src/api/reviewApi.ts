// src/api/reviewApi.ts

export interface ReviewResponse {
  review: string;
  predicted_rating: number;
  message: string;
  error?: string;
}

// Change this if your backend runs on a different port or domain
const API_BASE_URL = "http://127.0.0.1:8000/api";

export const predictReview = async (reviewText: string): Promise<ReviewResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/predict/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ review: reviewText }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    return data as ReviewResponse;
  } catch (error) {
    console.error("API error:", error);
    return {
      review: reviewText,
      predicted_rating: 0,
      message: "Failed to analyze review.",
      error: String(error),
    };
  }
};
