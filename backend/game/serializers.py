from rest_framework import serializers
from .models import Game

class GameSerializer(serializers.ModelSerializer):

    
    team1_name = serializers.CharField(source='team1.company.name', read_only=True)
    team2_name = serializers.CharField(source='team2.company.name', read_only=True)

    
    class Meta:
        model = Game
        fields = '__all__'
