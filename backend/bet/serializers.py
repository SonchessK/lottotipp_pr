from rest_framework import serializers
from .models import Bet

class BetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bet
        fields = '__all__'

class BetPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bet
        fields = ['user', 'predicted_team1_score', 'predicted_team2_score']
        
        def validate(self, data):
            if data['predicted_team1_score'] < 0 or data['predicted_team2_score'] < 0:
                raise serializers.ValidationError("Scores must be non-negative.")
            return data
