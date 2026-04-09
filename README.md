# Artly Django Backend

This project has been converted from a static frontend into a Django-based full stack application with:

- Django server-rendered pages
- MySQL-ready database configuration
- Validated login and signup flows
- Google single sign-on via `django-allauth`
- Razorpay checkout integration for payments
- Shippo-based shipment tracking integration

## Stack

- Python 3.11+
- Django 5.2
- MySQL
- Razorpay
- Shippo
- django-allauth

## Setup

1. Create and activate a virtual environment.
2. Install dependencies:
   `pip install -r requirements.txt`
3. Copy `.env.example` to `.env` and fill in your MySQL, Google OAuth, Razorpay, and Shippo credentials.
4. Create the MySQL database named in `.env`.
5. Run migrations:
   `python manage.py makemigrations`
   `python manage.py migrate`
6. Create an admin user:
   `python manage.py createsuperuser`
7. Seed demo data:
   `python manage.py seed_demo_data`
8. Start the app:
   `python manage.py runserver`

## Google SSO

1. Create Google OAuth credentials.
2. Set the callback URL to:
   `http://127.0.0.1:8000/accounts/google/login/callback/`
3. Add the client id and secret to `.env`.
4. In Django admin, create a SocialApp for Google and attach it to Site `1`.

## Payment Flow

- Authenticated users can start Razorpay checkout from the buy page.
- The browser opens Razorpay Checkout using a server-created Razorpay order.
- Successful payments are verified server-side before the local order is marked paid.

## Tracking Flow

- Orders store carrier and tracking number fields.
- The dashboard can call the Django tracking endpoint, which fetches live tracking data from Shippo.

## Important Notes

- This repo now uses Django as the primary runtime.
- Existing frontend assets were moved under `static/` and `templates/`.
- Some legacy standalone HTML files remain in the repo root, but Django templates under `templates/core/` are the active app views.
# art-gallery-management-system
A full-stack art gallery platform with buy, sell, rent, auction and admin management
