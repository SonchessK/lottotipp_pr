from rest_framework import viewsets
from .models import CustomUser
from .serializers import CustomUserSerializer, UserRoleSerializer

# Create your ViewSets here.

class CustomUserViewSet(viewsets.ModelViewSet):
    serializer_class = CustomUserSerializer

    def get_queryset(self):
        return CustomUser.objects.all()

class UserRoleViewSet(viewsets.ModelViewSet):
    serializer_class = UserRoleSerializer

    def get_queryset(self):
        role_id = self.request.query_params.get('role_id', None)
        qs = CustomUser.objects.all()
        if role_id is not None:
            return qs.filter(role_id=role_id)
        return qs
