import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
import os

# --- Load model + tokenizer only once ---
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TOKENIZER_PATH = os.path.join(BASE_DIR, "model", "tokenizer")
MODEL_PATH = os.path.join(BASE_DIR, "model", "best_roberta_model.pt")

tokenizer = AutoTokenizer.from_pretrained(TOKENIZER_PATH)

model = AutoModelForSequenceClassification.from_pretrained(
    "roberta-base",
    num_labels=5
)
model.load_state_dict(torch.load(MODEL_PATH, map_location="cpu"))
model.eval()


@csrf_exempt
def predict(request):
    if request.method == "POST":
        body = json.loads(request.body)
        text = body.get("text", "")

        inputs = tokenizer(
            text,
            return_tensors="pt",
            padding=True,
            truncation=True,
            max_length=150
        )

        with torch.no_grad():
            outputs = model(**inputs)
            rating = torch.argmax(outputs.logits, axis=1).item() + 1

        return JsonResponse({"rating": rating})

    return JsonResponse({"error": "POST only"}, status=400)
