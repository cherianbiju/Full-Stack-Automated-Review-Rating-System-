# Automated AI Review Rating Prediction System
## Project Overview

This project focuses on building an AI system to predict product review ratings across multiple categories. The system leverages NLP techniques and machine learning/deep learning models to automatically classify review ratings (1–5) based on textual review data.

---

## Project Workflow

### 1. Dataset Collection & Preparation
```
• Collect ≥500,000 reviews in CSV format (product, title, text, ratings, timestamp).
• Data cleaning:
    - Remove duplicates and null reviews
    - Standardize text (lowercasing, punctuation removal, emoji removal)
    - Remove spam/irrelevant entries
• Normalize ratings if required (1–5 scale).
• Balanced dataset creation: equal samples for each class.
• Train-test split (70/30 or 80/20).

```

### 2. Exploratory Data Analysis (EDA)
```
• Rating distribution and class imbalance visualization.
• Review length analysis (min, max, average length).
• Temporal trends (monthly/yearly patterns).
• Word cloud and TF-IDF keyword extraction.
• Sentiment analysis using VADER/TextBlob.
• Product-level rating distribution.
• N-gram analysis and topic modeling (LDA).
• Correlation heatmaps and confusion matrices.

```

### 3. Preprocessing and Feature Engineering
```
• Tokenization (WordPiece, BPE for transformers).
• Stopword removal and lemmatization.
• Sequence padding/truncation.
• Embedding extraction:
    - TF-IDF Vectorization
    - Word2Vec
    - GloVe Embeddings
• Custom review normalization:
    - Slang conversion
    - Repeated character normalization ("goooood" → "good")
    - Special symbol filtering

```

### 3. Model Development
```

Machine Learning models: Naive Bayes, Logistic Regression, Random Forest, XGBoost, LightGBM, SVM.

Deep Learning models: LSTM, BiLSTM, GRU, CNN for text classification.

Transformer-based models: BERT, DistilBERT, RoBERTa, ALBERT, XLNet.

Handle class imbalance using class weights or SMOTE.

Hyperparameter tuning and cross-validation for optimal performance.
```

### 4. Model Evaluation
```
Primary Metrics:
• Accuracy (Target: 70% +)
• Precision
• Recall
• F1-Score (Weighted, Macro)

Secondary Insights:
• Confusion Matrix analysis
• Per-class performance tracking
• Most misclassified ratings (typically 2 & 3 stars)
• Error analysis for sarcastic, ambiguous, or very short reviews
• Feature importance for classical ML models

```
---

## Tools & Libraries
```
Data Processing: Pandas, NumPy
ML: Scikit-learn, XGBoost, LightGBM
DL: PyTorch, TensorFlow/Keras
Transformers: HuggingFace Transformers
NLP Preprocessing: NLTK, SpaCy
Visualization: Matplotlib, Seaborn, Plotly
Backend: Django REST Framework
Deployment: Render / Localhost / Docker (optional)
Version Control: Git/GitHub

```

---

## Best Model: Fine-Tuned RoBERTa-base
```
• Superior contextual understanding
• Handles long reviews and subtle sentiment variations
• Final Test Accuracy ≈ 60.65%
• Strong for 1-star and 5-star predictions
• Difficulty with mid-range ratings (2 & 3 stars)


```

---

## Additional Insights
```
• Short reviews often classified incorrectly due to lack of context.
• Mid-range (2-3 star) ratings are hardest: neutral sentiment overlap.
• Sarcasm heavily affects accuracy.
• Longer reviews improve prediction confidence.
• Business insight: 1-star reviews often mention defects, shipping delays, or false product descriptions.

```

---

## Deployment
```
• Backend loads model once and performs inference under 150ms.
• CORS enabled for frontend integration.
• SQLite used for logging predictions.
• Easy deployment through Render, Railway, or Docker.


```

## Data download link
```
[Data Download Link](https://drive.google.com/drive/folders/1q9pvmWk_Wxwd7O3pLRGqf7UJ4s0uLXDh?usp=drive_link)

```