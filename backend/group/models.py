from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from users.models import CustomUser 

class Group(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Group {self.id} - {self.name}"
