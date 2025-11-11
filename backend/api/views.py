from .models import Review
import random
import json
from django.http import JsonResponse

def predict_review(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'POST request required'}, status=400)

    try:
        data = json.loads(request.body)
        review = data.get('review', '')
        if not review:
            return JsonResponse({'error': 'No review provided'}, status=400)

        # -------------------------------
        # Fake prediction
        rating = random.randint(1, 5)

        # -------------------------------
        # Save to DB
        review_obj = Review.objects.create(
            review_text=review,
            predicted_rating=rating
        )

        return JsonResponse({
            'review': review,
            'predicted_rating': rating,
            'message': 'This is a fake prediction; model integration coming soon.'
        })

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)
