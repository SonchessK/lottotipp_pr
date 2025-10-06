from rest_framework import serializers
from .models import Score

class ScoreSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    groupname = serializers.CharField(source='group_id.name', read_only=True)

    class Meta:
        model = Score
        fields = ['score', 'username', 'groupname']
