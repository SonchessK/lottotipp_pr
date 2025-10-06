from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .api import BetViewSet, BetPostViewSet

router = DefaultRouter()

# Unique basename für jedes ViewSet. Routen brauchen einen eindeutigen Namen, wenn sie auf dasselbe Modell zugreifen.
router.register(r'bet_get', BetViewSet, basename='bet_get')
router.register(r'bet_post', BetPostViewSet, basename='bet_post')


urlpatterns = [
    path('', include(router.urls)),
]