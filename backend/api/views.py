from django.http import JsonResponse
import pickle
import numpy as np
from tensorflow.keras.preprocessing.sequence import pad_sequences

# -------------------------------
# 1️⃣ Load tokenizer & ML model
# -------------------------------
TOKENIZER_PATH = '../data/tf_idf/tfidf_vectorizer.pkl'
MODEL_PATH = '../data/models/ML_Model.pkl'  # your pickle ML model

# Load tokenizer
with open(TOKENIZER_PATH, 'rb') as f:
    tokenizer = pickle.load(f)

# Load ML model
with open(MODEL_PATH, 'rb') as f:
    model = pickle.load(f)

MAX_LEN = 100  # same as during training

# -------------------------------
# 2️⃣ Predict view
# -------------------------------
def predict_review(request):
    # Get review from GET request
    review = request.GET.get('review', '')
    if not review:
        return JsonResponse({'error': 'No review provided'}, status=400)
    
    # Tokenize & pad
    seq = tokenizer.texts_to_sequences([review])
    
    # Replace empty sequences with [1] (OOV token)
    seq = [seq[0] if seq[0] else [1]]
    
    seq_pad = pad_sequences(seq, maxlen=MAX_LEN, padding='post', truncating='post')
    
    # Predict using ML model
    pred = model.predict(seq_pad)
    
    # Convert prediction to integer rating
    rating = int(pred[0])
    
    # Return JSON response
    return JsonResponse({'review': review, 'predicted_rating': rating})
