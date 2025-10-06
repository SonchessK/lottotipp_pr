from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from users.models import CustomUser 
from group.models import Group

class UserGroupMapping(models.Model):
    user_id = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='user_group_mappings')
    group_id = models.ForeignKey(Group, on_delete=models.CASCADE, related_name='user_group_mappings')
    groupRole_id = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(3)],
        help_text="Role ID: 1 for Admin, 2 for Member, 3 for Viewer"
    )
    score = models.IntegerField(default = 0)

    def __str__(self):
        return f"User: {self.user_id.username}, Group: {self.group_id.name}, Role: {self.groupRole_id}, Score: {self.score}"

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['user_id', 'group_id'], name='unique_user_group_mapping')
        ]
