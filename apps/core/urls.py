from django.urls import path

from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("index.html", views.home, name="home-html"),
    path("buy.html", views.buy_page, name="buy-page"),
    path("artwork/<slug:slug>/", views.artwork_detail, name="artwork-detail"),
    path("rent.html", views.rent_page, name="rent-page"),
    path("login.html", views.login_view, name="login"),
    path("signup.html", views.signup_view, name="signup"),
    path("logout/", views.logout_view, name="logout"),
    path("artist_dashboard.html", views.artist_dashboard, name="artist-dashboard"),
    path("user_dashboard.html", views.user_dashboard, name="user-dashboard"),
    path("rent_booking.html", views.rent_booking_view, name="rent-booking"),
    path("rent/<slug:slug>/booking/", views.rent_booking_view, name="rent-booking-slug"),
    path("payments/checkout/<int:artwork_id>/", views.create_checkout_session, name="create-checkout-session"),
    path("payments/cart-checkout/", views.create_cart_checkout_session, name="create-cart-checkout-session"),
    path("payments/verify/", views.verify_payment, name="verify-payment"),
    path("payments/demo-success/", views.demo_payment_success, name="demo-payment-success"),
    path("payments/success/<int:order_id>/", views.payment_success, name="payment-success"),
    path("tracking/<int:order_id>/", views.tracking_status, name="tracking-status"),
]

urlpatterns += [
    path(route, views.page_view, {"template_name": route}, name=route.replace(".html", "").replace("_", "-"))
    for route in views.STATIC_PAGES
]
