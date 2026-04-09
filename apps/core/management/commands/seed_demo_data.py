from decimal import Decimal

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand

from apps.core.models import Artwork, Order, Payment, UserProfile


class Command(BaseCommand):
    help = "Seed demo users and artworks for the Artly marketplace."

    def handle(self, *args, **options):
        users = [
            {
                "username": "oliver",
                "email": "oliver@example.com",
                "role": "artist",
                "password": "DemoPass123!",
            },
            {
                "username": "maya",
                "email": "maya@example.com",
                "role": "artist",
                "password": "DemoPass123!",
            },
            {
                "username": "aarav",
                "email": "aarav@example.com",
                "role": "artist",
                "password": "DemoPass123!",
            },
            {
                "username": "collector",
                "email": "collector@example.com",
                "role": "buyer",
                "password": "DemoPass123!",
            },
        ]

        artist_lookup = {}
        for user_data in users:
            user, created = User.objects.get_or_create(
                username=user_data["username"],
                defaults={"email": user_data["email"]},
            )
            if created:
                user.set_password(user_data["password"])
                user.save()
            elif user_data["email"] != user.email:
                user.email = user_data["email"]
                user.save(update_fields=["email"])
            UserProfile.objects.get_or_create(user=user, defaults={"role": user_data["role"]})
            artist_lookup[user.username] = user

        artworks = [
            {
                "title": "Midnight Echoes",
                "slug": "midnight-echoes",
                "artist": "oliver",
                "description": "A layered abstract composition designed for direct purchase.",
                "style": "abstract",
                "medium": "acrylic",
                "listing_type": "buy",
                "sale_price": Decimal("1200.00"),
                "monthly_rent": None,
                "image_url": "https://picsum.photos/seed/art1/800/600",
            },
            {
                "title": "Golden Horizon",
                "slug": "golden-horizon",
                "artist": "maya",
                "description": "A warm landscape built for collectors who want a statement piece.",
                "style": "landscape",
                "medium": "oil-painting",
                "listing_type": "buy",
                "sale_price": Decimal("850.00"),
                "monthly_rent": None,
                "image_url": "https://picsum.photos/seed/art2/800/600",
            },
            {
                "title": "Urban Solitude",
                "slug": "urban-solitude",
                "artist": "aarav",
                "description": "An urban scene with textured acrylic layers and a bold city palette.",
                "style": "urban",
                "medium": "acrylic",
                "listing_type": "buy",
                "sale_price": Decimal("2400.00"),
                "monthly_rent": None,
                "image_url": "https://picsum.photos/seed/art3/800/600",
            },
            {
                "title": "Still Waters",
                "slug": "still-waters",
                "artist": "maya",
                "description": "A clean minimalist print that works well for direct purchase.",
                "style": "minimalist",
                "medium": "digital",
                "listing_type": "buy",
                "sale_price": Decimal("680.00"),
                "monthly_rent": None,
                "image_url": "https://picsum.photos/seed/art4/800/600",
            },
            {
                "title": "Serene Valley",
                "slug": "serene-valley",
                "artist": "oliver",
                "description": "A calming landscape available for rental placements.",
                "style": "landscape",
                "medium": "oil-painting",
                "listing_type": "rent",
                "sale_price": None,
                "monthly_rent": Decimal("45.00"),
                "image_url": "https://picsum.photos/seed/rent1/800/600",
            },
            {
                "title": "Neon Pulse",
                "slug": "neon-pulse",
                "artist": "aarav",
                "description": "A vivid abstract piece suited for rental displays and events.",
                "style": "abstract",
                "medium": "acrylic",
                "listing_type": "rent",
                "sale_price": None,
                "monthly_rent": Decimal("60.00"),
                "image_url": "https://picsum.photos/seed/rent2/800/600",
            },
            {
                "title": "Minimalist Peak",
                "slug": "minimalist-peak",
                "artist": "maya",
                "description": "A digital mountain study priced for affordable rentals.",
                "style": "minimalist",
                "medium": "digital",
                "listing_type": "rent",
                "sale_price": None,
                "monthly_rent": Decimal("30.00"),
                "image_url": "https://picsum.photos/seed/rent3/800/600",
            },
            {
                "title": "Duality Bloom",
                "slug": "duality-bloom",
                "artist": "oliver",
                "description": "A floral composition available both for sale and monthly rental.",
                "style": "portrait",
                "medium": "watercolor",
                "listing_type": "both",
                "sale_price": Decimal("990.00"),
                "monthly_rent": Decimal("55.00"),
                "image_url": "https://picsum.photos/seed/both1/800/600",
            },
            {
                "title": "Coastal Drift",
                "slug": "coastal-drift",
                "artist": "maya",
                "description": "A breezy seascape listed for either purchase or rental.",
                "style": "landscape",
                "medium": "watercolor",
                "listing_type": "both",
                "sale_price": Decimal("1500.00"),
                "monthly_rent": Decimal("75.00"),
                "image_url": "https://picsum.photos/seed/both2/800/600",
            },
            {
                "title": "Signal & Silence",
                "slug": "signal-and-silence",
                "artist": "aarav",
                "description": "A contemporary digital work offered both as a purchase and rental listing.",
                "style": "digital",
                "medium": "digital",
                "listing_type": "both",
                "sale_price": Decimal("1750.00"),
                "monthly_rent": Decimal("80.00"),
                "image_url": "https://picsum.photos/seed/both3/800/600",
            },
        ]

        for artwork_data in artworks:
            artist_username = artwork_data.pop("artist")
            Artwork.objects.update_or_create(
                slug=artwork_data["slug"],
                defaults={
                    **artwork_data,
                    "artist": artist_lookup[artist_username],
                    "is_active": True,
                },
            )

        collector = artist_lookup["collector"]
        demo_orders = [
            {
                "artwork_slug": "midnight-echoes",
                "status": "paid",
                "shipping_carrier": "shippo",
                "shipping_tracking_number": "SHIPPO_TRANSIT",
                "shipping_status": "TRANSIT",
            },
            {
                "artwork_slug": "golden-horizon",
                "status": "fulfilled",
                "shipping_carrier": "shippo",
                "shipping_tracking_number": "SHIPPO_DELIVERED",
                "shipping_status": "DELIVERED",
            },
            {
                "artwork_slug": "urban-solitude",
                "status": "paid",
                "shipping_carrier": "shippo",
                "shipping_tracking_number": "SHIPPO_PRE_TRANSIT",
                "shipping_status": "PRE_TRANSIT",
            },
        ]

        for order_data in demo_orders:
            artwork = Artwork.objects.get(slug=order_data["artwork_slug"])
            order, _ = Order.objects.get_or_create(
                user=collector,
                artwork=artwork,
                shipping_tracking_number=order_data["shipping_tracking_number"],
                defaults={
                    "total_amount": artwork.sale_price or Decimal("0"),
                    "status": order_data["status"],
                    "shipping_carrier": order_data["shipping_carrier"],
                    "shipping_status": order_data["shipping_status"],
                },
            )
            order.total_amount = artwork.sale_price or Decimal("0")
            order.status = order_data["status"]
            order.shipping_carrier = order_data["shipping_carrier"]
            order.shipping_tracking_number = order_data["shipping_tracking_number"]
            order.shipping_status = order_data["shipping_status"]
            order.save()

            Payment.objects.update_or_create(
                order=order,
                defaults={
                    "provider": "razorpay",
                    "provider_payment_id": f"demo-{order.id}",
                    "amount": order.total_amount,
                    "currency": "inr",
                    "status": "succeeded",
                },
            )

        self.stdout.write(self.style.SUCCESS("Seeded 10 sample artworks, demo users, and tracking-ready orders successfully."))
