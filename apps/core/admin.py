from django.contrib import admin

from .models import Artwork, Order, Payment, RentalBooking, TrackingEvent, UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "role", "phone_number", "created_at")
    search_fields = ("user__username", "user__email", "phone_number")


@admin.register(Artwork)
class ArtworkAdmin(admin.ModelAdmin):
    list_display = ("title", "artist", "listing_type", "sale_price", "monthly_rent", "is_active")
    list_filter = ("listing_type", "medium", "is_active")
    search_fields = ("title", "slug", "artist__username")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(RentalBooking)
class RentalBookingAdmin(admin.ModelAdmin):
    list_display = ("artwork", "user", "start_date", "end_date", "estimated_total", "status")
    list_filter = ("status",)
    search_fields = ("artwork__title", "user__username")


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "artwork",
        "user",
        "status",
        "total_amount",
        "shipping_carrier",
        "shipping_tracking_number",
        "shipping_status",
    )
    list_filter = ("status", "shipping_carrier", "shipping_status")
    search_fields = ("artwork__title", "user__username", "shipping_tracking_number")
    list_editable = ("shipping_carrier", "shipping_tracking_number", "shipping_status")


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ("order", "provider", "provider_payment_id", "amount", "currency", "status")
    list_filter = ("provider", "status")
    search_fields = ("order__id", "provider_payment_id")


@admin.register(TrackingEvent)
class TrackingEventAdmin(admin.ModelAdmin):
    list_display = ("order", "status", "event_time", "external_id")
    list_filter = ("status",)
    search_fields = ("order__id", "external_id", "description")
