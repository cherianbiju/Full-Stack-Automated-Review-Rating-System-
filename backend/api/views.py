from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import random, json

@csrf_exempt
def predict_review(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'POST request required'}, status=400)

    try:
        data = json.loads(request.body)
        review = data.get('review', '')
        if not review:
            return JsonResponse({'error': 'No review provided'}, status=400)

        # 🔹 Fake prediction
        rating = random.randint(1, 5)

        return JsonResponse({
            'review': review,
            'predicted_rating': rating,
            'message': 'This is a fake prediction; model integration coming soon.'
        })

    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)
