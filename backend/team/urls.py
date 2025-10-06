from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .api import TeamGetViewSet

router = DefaultRouter()

# Unique basename für jedes ViewSet. Routen brauchen einen eindeutigen Namen, wenn sie auf dasselbe Modell zugreifen.
router.register(r'team_get', TeamGetViewSet, basename='team_get')

urlpatterns = [
    path('', include(router.urls)),
]