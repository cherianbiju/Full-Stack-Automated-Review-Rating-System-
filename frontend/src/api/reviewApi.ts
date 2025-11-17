// src/api/reviewApi.ts

export interface ReviewResponse {
  text: string;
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
      body: JSON.stringify({ text: reviewText }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    // Backend returns { rating: number } on success, or { error: string } on failure.
    if (data && typeof data.rating === "number") {
      return {
        text: reviewText,
        predicted_rating: data.rating,
        message: "Prediction successful",
      } as ReviewResponse;
    }

    // Fallback: return structured error info to the UI
    return {
      text: reviewText,
      predicted_rating: 0,
      message: data?.error || "Unexpected response from server",
      error: data?.error ? String(data.error) : undefined,
    } as ReviewResponse;
  } catch (error) {
    console.error("API error:", error);
    return {
      text: reviewText,
      predicted_rating: 0,
      message: "Failed to analyze review.",
      error: String(error),
    };
  }
};
