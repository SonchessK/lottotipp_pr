from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .api import GameViewSet

router = DefaultRouter()

# Unique basename für jedes ViewSet. Routen brauchen einen eindeutigen Namen, wenn sie auf dasselbe Modell zugreifen.
router.register(r'games', GameViewSet, basename='games')

urlpatterns = [
    path('', include(router.urls)),
]