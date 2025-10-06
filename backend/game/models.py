from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from django.core.exceptions import ValidationError
from team.models import Team


class Game(models.Model):
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()

    team1 = models.ForeignKey(Team, on_delete=models.CASCADE, related_name='games_as_team1')
    team2 = models.ForeignKey(Team, on_delete=models.CASCADE, related_name='games_as_team2')

    team1_score = models.IntegerField(null=True, blank=True)
    team2_score = models.IntegerField(null=True, blank=True)

    status = models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(5)]
    )
    #Beispielsweise 0 nicht gespielt, 1 läuft gerade, 2 Vorbei in der regulären Zeit, 3 Verlängerung, 4 Elfmeterschießen, 5 Abgebrochen

    pitch_number = models.IntegerField()

    #Flag ob die Ergebnisse der Teams ausgewertet werden
    score_evaluated = models.BooleanField(default=False)

    bet_evaluated = models.BooleanField(default=False)

    def clean(self):
        if self.start_time >= self.end_time:
            raise ValidationError("Startzeit muss vor Endzeit liegen.")
        if self.team1 == self.team2:
            raise ValidationError("Ein Spiel kann nicht zwischen demselben Team stattfinden.")
        if self.status not in range(0, 6):
            raise ValidationError("Status muss zwischen 0 (nicht gespielt) und 5 (abgebrochen) liegen.")
        if self.status in [1, 2, 3, 4] and (self.team1_score is None or self.team2_score is None):
            raise ValidationError("Punktzahlen müssen gesetzt sein, wenn das Spiel läuft oder vorbei ist.")
        if self.status == 0 and (self.team1_score is not None or self.team2_score is not None):
            raise ValidationError("Punktzahlen dürfen nicht gesetzt sein, wenn das Spiel noch nicht gespielt wurde.")
        if self.team1_score is not None and self.team1_score < 0:
            raise ValidationError("Punktzahl von Team 1 darf nicht negativ sein.")
        if self.team2_score is not None and self.team2_score < 0:
            raise ValidationError("Punktzahl von Team 2 darf nicht negativ sein.")
        if self.pitch_number < 1 or self.pitch_number > 10: # to do: hier später die tatsächliche Anzahl der Plätze angeben anstelle von 10
            raise ValidationError("Pitch-Nummer muss zwischen 1 und 10 liegen.")

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
        if self.status in [2, 3, 4]:
            self.team1.update_score()
            self.team2.update_score()     

    def __str__(self):
        return f"Game {self.id}: Team {self.team1_id} vs Team {self.team2_id}"
