import streamlit as st
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

# -----------------------------
# Load DistilBERT model
# -----------------------------
@st.cache_resource
def load_distilbert():
    model_path = "../models/distilbert_model_hf"   # ✔ Correct Folder

    tokenizer = AutoTokenizer.from_pretrained(model_path)
    model = AutoModelForSequenceClassification.from_pretrained(model_path)

    model.eval()  # inference mode
    return tokenizer, model


tokenizer, model = load_distilbert()

# -----------------------------
# Streamlit UI
# -----------------------------
st.set_page_config(page_title="Review Rating Predictor", layout="centered")
st.title("⭐ DistilBERT Review Rating Predictor")

user_review = st.text_area(
    "Enter a review:",
    height=150,
    placeholder="Type or paste a product review here..."
)

# -----------------------------
# Prediction Logic
# -----------------------------
def predict_rating(text):
    inputs = tokenizer(
        text,
        padding=True,
        truncation=True,
        max_length=256,
        return_tensors="pt"
    )

    with torch.no_grad():
        outputs = model(**inputs)
        logits = outputs.logits
        prediction = torch.argmax(logits, dim=1).item()  # 0–4 range

    return prediction + 1   # convert to 1–5 rating


if st.button("🔍 Predict"):
    if not user_review.strip():
        st.warning("Please enter a review!")
    else:
        rating = predict_rating(user_review)

        st.markdown("### 📊 Prediction Result")
        st.success(f"⭐ **Predicted Rating:** {rating} / 5")
