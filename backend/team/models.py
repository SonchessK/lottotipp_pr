from django.db import models

from company.models import Company

###

class Team(models.Model):
    #name = models.CharField(max_length=100)
    points = models.IntegerField(default=0)
    mixed = models.BooleanField(default = False)
    company = models.ForeignKey(Company, on_delete=models.CASCADE, default = 1)
    
    def __str__(self):
        return f"{self.company.name} ({'Mixed' if self.mixed else 'Herren'}) - Team {self.id} "
    
    def update_score(self):
        from game.models import Game
        games_as_team1 = Game.objects.filter(team1=self, status=2)
        games_as_team2 = Game.objects.filter(team2=self, status=2)

        points = 0
        for game in games_as_team1:
            if game.team1_score > game.team2_score:
                points += 3
            elif game.team1_score == game.team2_score:
                points += 1

        for game in games_as_team2:
            if game.team2_score > game.team1_score:
                points += 3
            elif game.team2_score == game.team1_score:
                points += 1

        self.points = points
        self.save(update_fields=["points"])
