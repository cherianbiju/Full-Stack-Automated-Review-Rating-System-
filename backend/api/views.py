# api/views.py
import torch
from transformers import RobertaConfig, RobertaForSequenceClassification, AutoTokenizer
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
import os

# -------------------------------
# Paths (local to backend folder)
# -------------------------------
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(BASE_DIR, "model")
CONFIG_PATH = os.path.join(MODEL_DIR, "best_roberta_model").replace("\\", "/")
MODEL_PATH = os.path.join(MODEL_DIR, "best_roberta_model.pt").replace("\\", "/")
TOKENIZER_PATH = os.path.join(MODEL_DIR, "tokenizer").replace("\\", "/")

# -------------------------------
# Load tokenizer
# -------------------------------
tokenizer = AutoTokenizer.from_pretrained(TOKENIZER_PATH)

# -------------------------------
# Load model architecture + weights
# -------------------------------
config = RobertaConfig.from_pretrained(CONFIG_PATH)
model = RobertaForSequenceClassification(config)

state_dict = torch.load(MODEL_PATH, map_location="cpu")
model.load_state_dict(state_dict)
model.eval()

# -------------------------------
# Prediction function
# -------------------------------
def predict_text(text):
    inputs = tokenizer(
        text,
        return_tensors="pt",
        padding=True,
        truncation=True,
        max_length=150
    )
    with torch.no_grad():
        outputs = model(**inputs)
        rating = torch.argmax(outputs.logits, dim=1).item() + 1  # +1 since labels are 1-5
    return rating

# -------------------------------
# Django API view
# -------------------------------
@csrf_exempt
def predict(request):
    if request.method == "POST":
        try:
            body = json.loads(request.body)
            text = body.get("text", "")
            if not text:
                return JsonResponse({"error": "No text provided"}, status=400)

            rating = predict_text(text)
            return JsonResponse({"rating": rating})

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "POST method required"}, status=400)
