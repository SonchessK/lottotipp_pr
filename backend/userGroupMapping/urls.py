from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .api import UserGroupMappingViewSet

router = DefaultRouter()

# Unique basename für jedes ViewSet. Routen brauchen einen eindeutigen Namen, wenn sie auf dasselbe Modell zugreifen.
router.register(r'userGroupMapping', UserGroupMappingViewSet, basename='userGroupMapping')

urlpatterns = [
    path('', include(router.urls)),
]