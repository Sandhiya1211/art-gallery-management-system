from decimal import Decimal

from django.contrib.auth.models import User
from django.core.validators import MinValueValidator
from django.db import models


class UserProfile(models.Model):
    ROLE_CHOICES = (
        ("buyer", "Buyer / Collector"),
        ("artist", "Artist / Creator"),
    )

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default="buyer")
    phone_number = models.CharField(max_length=20, blank=True)
    marketing_opt_in = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.user.username} ({self.role})"


class Artwork(models.Model):
    LISTING_CHOICES = (
        ("buy", "Buy"),
        ("rent", "Rent"),
        ("both", "Buy & Rent"),
    )
    MEDIUM_CHOICES = (
        ("acrylic", "Acrylic"),
        ("oil-painting", "Oil Painting"),
        ("watercolor", "Watercolor"),
        ("digital", "Digital Art"),
    )

    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    artist = models.ForeignKey(User, on_delete=models.CASCADE, related_name="artworks")
    description = models.TextField(blank=True)
    style = models.CharField(max_length=100)
    medium = models.CharField(max_length=50, choices=MEDIUM_CHOICES)
    listing_type = models.CharField(max_length=10, choices=LISTING_CHOICES, default="buy")
    sale_price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0"))], null=True, blank=True)
    monthly_rent = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0"))], null=True, blank=True)
    image_url = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.title


class RentalBooking(models.Model):
    STATUS_CHOICES = (
        ("pending", "Pending"),
        ("confirmed", "Confirmed"),
        ("cancelled", "Cancelled"),
    )

    artwork = models.ForeignKey(Artwork, on_delete=models.CASCADE, related_name="rental_bookings")
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="rental_bookings")
    start_date = models.DateField()
    end_date = models.DateField()
    estimated_total = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0"))])
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)


class Order(models.Model):
    STATUS_CHOICES = (
        ("draft", "Draft"),
        ("paid", "Paid"),
        ("fulfilled", "Fulfilled"),
        ("cancelled", "Cancelled"),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="orders")
    artwork = models.ForeignKey(Artwork, on_delete=models.CASCADE, related_name="orders")
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0"))])
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="draft")
    shipping_tracking_number = models.CharField(max_length=100, blank=True)
    shipping_carrier = models.CharField(max_length=100, blank=True)
    shipping_status = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)


class Payment(models.Model):
    STATUS_CHOICES = (
        ("pending", "Pending"),
        ("succeeded", "Succeeded"),
        ("failed", "Failed"),
    )

    order = models.OneToOneField(Order, on_delete=models.CASCADE, related_name="payment")
    provider = models.CharField(max_length=50, default="razorpay")
    provider_payment_id = models.CharField(max_length=255, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=10, default="inr")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    checkout_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)


class TrackingEvent(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="tracking_events")
    external_id = models.CharField(max_length=255, blank=True)
    status = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    event_time = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-event_time"]
