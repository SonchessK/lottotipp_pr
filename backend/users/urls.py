from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .api import CustomUserViewSet, UserRoleViewSet

router = DefaultRouter()

# Unique basename für jedes ViewSet. Routen brauchen einen eindeutigen Namen, wenn sie auf dasselbe Modell zugreifen.

router.register(r'users', CustomUserViewSet, basename='customuser')
router.register(r'user-roles', UserRoleViewSet, basename='userrole')


urlpatterns = [
    path('', include(router.urls)),
]