from django.db import models
from django.utils.timezone import now

class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True)
    author = models.CharField(max_length=100)
    thumbnail = models.ImageField(upload_to='photos/%Y/%m/%d/')
    content = models.TextField()
    date_created = models.DateTimeField(default=now, blank=True)
    is_published = models.BooleanField(default=True)

    def __str__(self):
        return self.title
