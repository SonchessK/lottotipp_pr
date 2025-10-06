from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import MinValueValidator, MaxValueValidator
from company.models import Company

class CustomUser(AbstractUser):
    
    additional_info = models.TextField(blank=True, null=True)
    
    company = models.ForeignKey(Company, on_delete=models.CASCADE, default = 1)
    
    role_id = models.IntegerField(
        blank=False, null=False, default=0,
        validators=[MinValueValidator(0), MaxValueValidator(4)]
    )
    # Bsp: role_id: 0 - user, 1 - admin, 2 - superuser, 3 - moderator, 4 - guest

    REQUIRED_FIELDS = ['company', 'role_id']