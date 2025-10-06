from rest_framework import viewsets
from .models import Bet
from .serializers import BetSerializer, BetPostSerializer

class BetViewSet(viewsets.ModelViewSet):
    serializer_class = BetSerializer

    def get_queryset(self):
        return Bet.objects.all()
            
class BetPostViewSet(viewsets.ModelViewSet):
    queryset = Bet.objects.all()
    serializer_class = BetPostSerializer

    def list(self, request, *args, **kwargs):
        # Optional: Deaktiviere GET /bet_post/
        from rest_framework.response import Response
        return Response({"detail": "GET not allowed on this endpoint."}, status=405)
        