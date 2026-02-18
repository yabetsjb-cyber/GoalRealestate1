from django.db import models
from django.utils.timezone import now

class Testimonial(models.Model):
    name = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    comment = models.TextField()
    photo = models.ImageField(upload_to='photos/testimonials', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=now, blank=True)

    def __str__(self):
        return self.name
