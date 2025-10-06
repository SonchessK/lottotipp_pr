from rest_framework import serializers
from .models import Team

class TeamSerializer(serializers.ModelSerializer):
    class Meta:
        model = Team
        fields = '__all__'
    
 #   def validate(self, data):
 #       # no empty fields allowed
 #       if 'name' in data and not data['name']:
 #           raise serializers.ValidationError("Teamname/Gesellschaft darf nicht leer sein.")
 #       # validate name
 #       if 'name' in data:
 #           team_name = data['name']
 #           if not Team.objects.filter(name=team_name).exists():
 #               raise serializers.ValidationError(f"Team '{team_name}' ist kein valider Teamname/Gesellschaft.")
 #       return data
