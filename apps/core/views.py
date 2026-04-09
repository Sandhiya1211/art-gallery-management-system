from decimal import Decimal
import json

from django.conf import settings
from django.contrib import messages
from django.contrib.auth import login, logout
from django.contrib.auth.decorators import login_required
from django.db import transaction
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.utils.dateparse import parse_datetime
from django.urls import reverse
from django.views.decorators.http import require_GET, require_POST
from allauth.socialaccount.models import SocialApp

from .forms import LoginForm, RentalBookingForm, SignupForm
from .models import Artwork, Order, Payment, TrackingEvent
from .services import RazorpayPaymentService, ShippoTrackingService


from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .gemini_chatbot import get_ai_response

@csrf_exempt
def chatbot_view(request):
    if request.method == "POST":
        data = json.loads(request.body)
        message = data.get("message")

        reply = get_ai_response(message)

        return JsonResponse({"reply": reply})


STATIC_PAGES = {
    "artist_profile.html": "artist_profile.html",
    "cart.html": "cart.html",
    "sell.html": "sell.html",
}

DEMO_TRACKING_NUMBERS = (
    "SHIPPO_PRE_TRANSIT",
    "SHIPPO_TRANSIT",
    "SHIPPO_DELIVERED",
)


def _dashboard_route_for_user(user):
    if getattr(getattr(user, "profile", None), "role", "") == "artist":
        return "artist-dashboard"
    return "user-dashboard"


def _is_test_mode():
    return settings.RAZORPAY_KEY_ID.startswith("rzp_test_")


def _assign_demo_tracking(order):
    tracking_number = DEMO_TRACKING_NUMBERS[order.id % len(DEMO_TRACKING_NUMBERS)]
    status_map = {
        "SHIPPO_PRE_TRANSIT": "PRE_TRANSIT",
        "SHIPPO_TRANSIT": "TRANSIT",
        "SHIPPO_DELIVERED": "DELIVERED",
    }
    order.shipping_carrier = "shippo"
    order.shipping_tracking_number = tracking_number
    order.shipping_status = status_map[tracking_number]
    order.save(update_fields=["shipping_carrier", "shipping_tracking_number", "shipping_status"])


def _ensure_demo_tracking_for_order(order):
    if not _is_test_mode() or order.status not in ["paid", "fulfilled"]:
        return
    if order.shipping_carrier != "shippo" or order.shipping_tracking_number not in DEMO_TRACKING_NUMBERS:
        _assign_demo_tracking(order)


def _demo_tracking_payload(order):
    descriptions = {
        "PRE_TRANSIT": "The carrier has received the electronic shipment information.",
        "TRANSIT": "Your shipment is currently moving through the carrier network.",
        "DELIVERED": "Your shipment has been delivered.",
    }
    detail = descriptions.get(order.shipping_status or "PRE_TRANSIT", "Tracking is available for this shipment.")
    return {
        "carrier": order.shipping_carrier or "shippo",
        "tracking_number": order.shipping_tracking_number or "",
        "tracking_url_provider": "",
        "eta": "",
        "status": order.shipping_status or "PRE_TRANSIT",
        "status_details": detail,
        "status_date": "",
        "history": [
            {
                "status": order.shipping_status or "PRE_TRANSIT",
                "status_details": detail,
                "status_date": "",
                "location": "",
            }
        ],
    }


def home(request):
    featured_artworks = Artwork.objects.filter(
        is_active=True,
        listing_type__in=["buy", "both"],
    ).select_related("artist")[:6]
    return render(request, "core/index.html", {"featured_artworks": featured_artworks})


def buy_page(request):
    artworks = Artwork.objects.filter(
        is_active=True,
        listing_type__in=["buy", "both"],
    ).select_related("artist")
    return render(request, "core/buy.html", {"artworks": artworks})


def rent_page(request):
    artworks = Artwork.objects.filter(
        is_active=True,
        listing_type__in=["rent", "both"],
    ).select_related("artist")
    return render(request, "core/rent.html", {"artworks": artworks})


def artwork_detail(request, slug):
    artwork = get_object_or_404(Artwork.objects.select_related("artist"), slug=slug, is_active=True)
    related_artworks = Artwork.objects.filter(
        is_active=True,
        listing_type__in=["buy", "both"],
    ).exclude(id=artwork.id).select_related("artist")[:3]
    return render(
        request,
        "core/art_detail.html",
        {"artwork": artwork, "related_artworks": related_artworks, "razorpay_test_mode": _is_test_mode()},
    )


def page_view(request, template_name):
    return render(request, f"core/{template_name}", {"razorpay_test_mode": _is_test_mode()})


def login_view(request):
    if request.user.is_authenticated:
        return redirect(_dashboard_route_for_user(request.user))

    form = LoginForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        user = form.cleaned_data["user"]
        login(request, user)
        if not form.cleaned_data.get("remember_me"):
            request.session.set_expiry(0)
        messages.success(request, "You are now signed in.")
        return redirect(_dashboard_route_for_user(user))

    google_login_available = SocialApp.objects.filter(provider="google", sites__id=settings.SITE_ID).exists()

    return render(
        request,
        "core/login.html",
        {
            "form": form,
            "google_login_url": reverse("google_login") if google_login_available else None,
            "google_login_available": google_login_available,
        },
    )


def signup_view(request):
    if request.user.is_authenticated:
        return redirect(_dashboard_route_for_user(request.user))

    form = SignupForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        user = form.save()
        login(request, user, backend="django.contrib.auth.backends.ModelBackend")
        messages.success(request, f"Account created successfully. Welcome, {user.username}!")
        return redirect(_dashboard_route_for_user(user))

    google_login_available = SocialApp.objects.filter(provider="google", sites__id=settings.SITE_ID).exists()

    return render(
        request,
        "core/signup.html",
        {
            "form": form,
            "google_login_url": reverse("google_login") if google_login_available else None,
            "google_login_available": google_login_available,
        },
    )


@login_required
def logout_view(request):
    logout(request)
    messages.success(request, "You have been signed out.")
    return redirect("home")


@login_required
def user_dashboard(request):
    orders = request.user.orders.filter(status__in=["paid", "fulfilled", "cancelled"]).select_related("artwork").order_by("-created_at")
    rentals = request.user.rental_bookings.select_related("artwork").order_by("-created_at")
    for order in orders:
        _ensure_demo_tracking_for_order(order)
    return render(request, "core/user_dashboard.html", {"orders": orders, "rentals": rentals})


@login_required
def artist_dashboard(request):
    return render(request, "core/artist_dashboard.html")


@login_required
def rent_booking_view(request, slug="serene-valley"):
    artwork = get_object_or_404(Artwork, slug=slug, listing_type__in=["rent", "both"])
    form = RentalBookingForm(request.POST or None)
    estimated_total = None

    if request.method == "POST" and form.is_valid():
        booking = form.save(commit=False)
        booking.user = request.user
        booking.artwork = artwork
        days = (form.cleaned_data["end_date"] - form.cleaned_data["start_date"]).days
        months = max(1, (days + 29) // 30)
        booking.estimated_total = Decimal(months) * (artwork.monthly_rent or Decimal("0"))
        booking.save()
        messages.success(request, "Rental request submitted successfully.")
        return redirect("user-dashboard")

    if form.is_bound and form.is_valid():
        days = (form.cleaned_data["end_date"] - form.cleaned_data["start_date"]).days
        months = max(1, (days + 29) // 30)
        estimated_total = Decimal(months) * (artwork.monthly_rent or Decimal("0"))

    return render(
        request,
        "core/rent_booking.html",
        {"artwork": artwork, "form": form, "estimated_total": estimated_total},
    )


@login_required
@require_POST
def create_checkout_session(request, artwork_id):
    artwork = get_object_or_404(Artwork, id=artwork_id, listing_type__in=["buy", "both"])
    try:
        payload = _create_checkout_payload(
            request=request,
            artworks=[artwork],
            description=artwork.title,
            cart_item_ids=[f"art-{artwork.id}"],
        )
        return JsonResponse(payload)
    except Exception as exc:
        return JsonResponse({"error": str(exc)}, status=400)


@login_required
@require_POST
def create_cart_checkout_session(request):
    payload = json.loads(request.body.decode("utf-8"))
    artwork_ids = payload.get("artwork_ids") or []
    if not artwork_ids:
        return JsonResponse({"error": "No artwork ids were provided for checkout."}, status=400)

    artworks = list(
        Artwork.objects.filter(
            id__in=artwork_ids,
            is_active=True,
            listing_type__in=["buy", "both"],
        ).select_related("artist")
    )
    if len(artworks) != len(set(artwork_ids)):
        return JsonResponse({"error": "One or more selected artworks are unavailable for purchase."}, status=400)

    try:
        checkout_payload = _create_checkout_payload(
            request=request,
            artworks=sorted(artworks, key=lambda artwork: artwork_ids.index(artwork.id)),
            description=f"{len(artworks)} artwork(s) from your cart",
            cart_item_ids=[f"art-{artwork.id}" for artwork in artworks],
        )
        return JsonResponse(checkout_payload)
    except Exception as exc:
        return JsonResponse({"error": str(exc)}, status=400)


@login_required
@require_POST
def verify_payment(request):
    payload = json.loads(request.body.decode("utf-8"))
    internal_order_id = payload.get("internal_order_id")
    internal_order_ids = payload.get("internal_order_ids") or []
    razorpay_order_id = payload.get("razorpay_order_id")
    razorpay_payment_id = payload.get("razorpay_payment_id")
    razorpay_signature = payload.get("razorpay_signature")

    order_ids = internal_order_ids or ([internal_order_id] if internal_order_id else [])

    if not all([order_ids, razorpay_order_id, razorpay_payment_id, razorpay_signature]):
        return JsonResponse({"error": "Missing Razorpay payment verification fields."}, status=400)

    orders = list(Order.objects.filter(id__in=order_ids, user=request.user).select_related("payment"))
    if len(orders) != len(order_ids):
        return JsonResponse({"error": "Unable to locate all orders for payment verification."}, status=404)

    try:
        RazorpayPaymentService().verify_signature(
            razorpay_order_id=razorpay_order_id,
            razorpay_payment_id=razorpay_payment_id,
            razorpay_signature=razorpay_signature,
        )
    except Exception as exc:
        for order in orders:
            order.status = "cancelled"
            order.save(update_fields=["status"])
            if hasattr(order, "payment"):
                order.payment.status = "failed"
                order.payment.provider_payment_id = razorpay_payment_id
                order.payment.save(update_fields=["status", "provider_payment_id"])
        return JsonResponse({"error": str(exc)}, status=400)

    for order in orders:
        order.status = "paid"
        order.save(update_fields=["status"])
        _ensure_demo_tracking_for_order(order)
        if hasattr(order, "payment"):
            order.payment.status = "succeeded"
            order.payment.provider_payment_id = razorpay_payment_id
            order.payment.save(update_fields=["status", "provider_payment_id"])

    redirect_url = (
        reverse("payment-success", kwargs={"order_id": orders[0].id})
        if len(orders) == 1
        else reverse("user-dashboard")
    )
    return JsonResponse({"redirect_url": redirect_url})


@login_required
@require_POST
def demo_payment_success(request):
    if not _is_test_mode():
        return JsonResponse({"error": "Manual test payment is available only in Razorpay test mode."}, status=400)

    payload = json.loads(request.body.decode("utf-8"))
    internal_order_id = payload.get("internal_order_id")
    internal_order_ids = payload.get("internal_order_ids") or []
    order_ids = internal_order_ids or ([internal_order_id] if internal_order_id else [])

    if not order_ids:
        return JsonResponse({"error": "No local order ids were supplied."}, status=400)

    orders = list(Order.objects.filter(id__in=order_ids, user=request.user).select_related("payment"))
    if len(orders) != len(order_ids):
        return JsonResponse({"error": "Unable to locate all orders for manual test payment."}, status=404)

    for order in orders:
        order.status = "paid"
        order.save(update_fields=["status"])
        _ensure_demo_tracking_for_order(order)
        if hasattr(order, "payment"):
            order.payment.status = "succeeded"
            order.payment.provider_payment_id = f"manual-test-success-{order.id}"
            order.payment.save(update_fields=["status", "provider_payment_id"])

    redirect_url = (
        reverse("payment-success", kwargs={"order_id": orders[0].id})
        if len(orders) == 1
        else reverse("user-dashboard")
    )
    return JsonResponse({"redirect_url": redirect_url})


@login_required
def payment_success(request, order_id):
    order = get_object_or_404(Order, id=order_id, user=request.user, status="paid")
    _ensure_demo_tracking_for_order(order)
    messages.success(request, "Payment completed successfully.")
    return redirect("user-dashboard")


@login_required
@require_GET
def tracking_status(request, order_id):
    order = get_object_or_404(Order, id=order_id, user=request.user)
    _ensure_demo_tracking_for_order(order)
    if not order.shipping_tracking_number or not order.shipping_carrier:
        return JsonResponse({"error": "Tracking is not available for this order yet."}, status=400)

    try:
        service = ShippoTrackingService()
        tracking_payload = service.fetch_tracking_status(
            carrier=order.shipping_carrier,
            tracking_number=order.shipping_tracking_number,
        )
    except Exception as exc:
        if _is_test_mode() and order.shipping_tracking_number in DEMO_TRACKING_NUMBERS:
            return JsonResponse(
                {
                    "order_id": order.id,
                    "shipping_status": order.shipping_status,
                    "tracking": _demo_tracking_payload(order),
                }
            )
        return JsonResponse({"error": str(exc)}, status=400)

    tracking_status_value = tracking_payload.get("tracking_status", {})
    order.shipping_status = tracking_status_value.get("status", order.shipping_status)
    order.save(update_fields=["shipping_status"])

    if tracking_status_value:
        event_time = parse_datetime(tracking_status_value.get("status_date", "")) or order.created_at
        TrackingEvent.objects.get_or_create(
            order=order,
            external_id=tracking_status_value.get("object_id", ""),
            defaults={
                "status": tracking_status_value.get("status", "unknown"),
                "description": tracking_status_value.get("status_details", ""),
                "event_time": event_time,
            },
        )

    normalized_payload = service.normalize_tracking_payload(tracking_payload)
    return JsonResponse(
        {
            "order_id": order.id,
            "shipping_status": order.shipping_status,
            "tracking": normalized_payload,
        }
    )


def _create_checkout_payload(*, request, artworks, description, cart_item_ids):
    if not artworks:
        raise ValueError("No artworks were supplied for checkout.")

    with transaction.atomic():
        orders = [
            Order.objects.create(
                user=request.user,
                artwork=artwork,
                total_amount=artwork.sale_price or Decimal("0"),
            )
            for artwork in artworks
        ]
        total_amount = sum((order.total_amount for order in orders), Decimal("0"))
        receipt_id = orders[0].id if len(orders) == 1 else f"cart-{request.user.id}-{orders[0].id}"
        provider_order = RazorpayPaymentService().create_order(
            order_id=receipt_id,
            amount=total_amount,
            product_name=description,
        )
        for order in orders:
            Payment.objects.create(
                order=order,
                provider="razorpay",
                provider_payment_id=provider_order["id"],
                amount=order.total_amount,
                currency=settings.RAZORPAY_CURRENCY.lower(),
            )

    payload = {
        "key": settings.RAZORPAY_KEY_ID,
        "amount": int(total_amount * 100),
        "currency": settings.RAZORPAY_CURRENCY,
        "name": "Artly",
        "description": description,
        "order_id": provider_order["id"],
        "prefill": {
            "name": request.user.get_full_name() or request.user.username,
            "email": request.user.email,
        },
        "cart_item_ids": cart_item_ids,
        "is_test_mode": settings.RAZORPAY_KEY_ID.startswith("rzp_test_"),
    }
    if len(orders) == 1:
        payload["internal_order_id"] = orders[0].id
    else:
        payload["internal_order_ids"] = [order.id for order in orders]
    return payload


def page_view(request, template_name):
    # 🔥 Restrict sell page
    if template_name == "sell.html" and not request.user.is_authenticated:
        return redirect("login")

    return render(request, f"core/{template_name}", {"razorpay_test_mode": _is_test_mode()})