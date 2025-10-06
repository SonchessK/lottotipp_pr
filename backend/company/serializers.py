from rest_framework import serializers
from .models import Company

class CompanySerializer(serializers.ModelSerializer):
    


    class Meta:
        model = Company
        fields = '__all__'
    
    def validate(self, data):
        # no empty fields allowed
        if 'name' in data and not data['name']:
            raise serializers.ValidationError("Teamname/Gesellschaft darf nicht leer sein.")
        # validate name
        if 'name' in data:
            company_name = data['name']
            if not Company.objects.filter(name=company_name).exists():
                raise serializers.ValidationError(f"Company '{company_name}' ist kein valider Teamname/Gesellschaft.")
        return data
