from rest_framework import viewsets
from .models import UserGroupMapping
from .serializers import UserGroupMappingSerializer

class UserGroupMappingViewSet(viewsets.ModelViewSet):
    serializer_class = UserGroupMappingSerializer

    def get_queryset(self):
        return UserGroupMapping.objects.all()
            