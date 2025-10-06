from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from users.models import CustomUser # Passe den Importpfad ggf. an
from game.models import Game

class Score(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    # groupID als ForeignKey gesetzt und nicht so wie vorher als IntegerField
    group_id = models.ForeignKey('group.Group', on_delete=models.CASCADE) #'group.Group' ist ein Lazy-String, der Django sagt: „Lade das Modell später, wenn es verfügbar ist.“
    # vorher:
    #group_id = models.IntegerField(
    #    blank=False,
    #    null=False,
    #    validators=[MinValueValidator(0), MaxValueValidator(10000)])
    score = models.IntegerField()
    #Es darf nur eine Kombination aus User und group_id geben
    class Meta:
        unique_together = ('user', 'group_id')

    def __str__(self):
        return f"Score {self.id} - User {self.user_id} - Group {self.group_id} - Score {self.score}"
