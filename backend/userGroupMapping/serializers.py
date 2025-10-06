from rest_framework import serializers
from .models import UserGroupMapping

class UserGroupMappingSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserGroupMapping
        fields = '__all__'
