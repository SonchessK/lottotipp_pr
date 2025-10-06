from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from users.models import CustomUser # Passe den Importpfad ggf. an
from game.models import Game
from group.models import Group
from userGroupMapping.models import UserGroupMapping

# Create your models here.

class Bet(models.Model):
    identity_id = models.ForeignKey(UserGroupMapping, on_delete=models.CASCADE, null=True,
    blank=True,default = None)
    #user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name = 'bet_user')
    game = models.ForeignKey(Game, on_delete=models.CASCADE)
    #group_id = models.ForeignKey(Group, on_delete=models.CASCADE, related_name='bet_group', default = 1) #erstmal den Default auf 1 gesetzt
    predicted_team1_score = models.IntegerField()
    predicted_team2_score = models.IntegerField()

    #def __str__(self):
    #    return f"{self.user} {self.group_id} - Bet {self.id}: {self.predicted_team1_score}:{self.predicted_team2_score}"
    
    def __str__(self):
        user = self.identity_id.user_id.username
        group = self.identity_id.group_id.name
        return f"{user} ({group}) - Bet {self.id}: {self.predicted_team1_score}:{self.predicted_team2_score}"
