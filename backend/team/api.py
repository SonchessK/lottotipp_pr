from rest_framework import viewsets
from .models import Team
from .serializers import TeamSerializer

class TeamGetViewSet(viewsets.ModelViewSet):
    serializer_class = TeamSerializer

    def get_queryset(self):
        return Team.objects.all()
 