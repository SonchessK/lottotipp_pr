from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser

class CustomUserAdmin(UserAdmin):
    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        ('Role', {'fields': ('role_id',)}),
        ('Company', {'fields': ('company',)}),
        ('Additional Info', {'fields': ('additional_info',)}),
        ('Personal info', {'fields': ('first_name', 'last_name', 'email')}),
        ('Permissions', {'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('last_login', 'date_joined')}),
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',), # Class for styling
            'description': 'Fields required to create a new user.',
            'fields': ('username', 'password1', 'password2', 'company', 'role_id', 'additional_info'),
        }),
    )

admin.site.register(CustomUser, CustomUserAdmin)