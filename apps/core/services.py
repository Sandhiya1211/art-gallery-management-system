from decimal import Decimal

import requests
import razorpay
from django.conf import settings


class RazorpayPaymentService:
    def __init__(self):
        if not settings.RAZORPAY_KEY_ID or not settings.RAZORPAY_KEY_SECRET:
            raise RuntimeError("Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to your environment.")
        self.client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

    def create_order(self, *, order_id: int, amount: Decimal, product_name: str):
        return self.client.order.create(
            data={
                "amount": int(amount * 100),
                "currency": settings.RAZORPAY_CURRENCY,
                "receipt": f"artly-order-{order_id}",
                "notes": {
                    "internal_order_id": str(order_id),
                    "product_name": product_name,
                },
            }
        )

    def verify_signature(self, *, razorpay_order_id: str, razorpay_payment_id: str, razorpay_signature: str):
        self.client.utility.verify_payment_signature(
            {
                "razorpay_order_id": razorpay_order_id,
                "razorpay_payment_id": razorpay_payment_id,
                "razorpay_signature": razorpay_signature,
            }
        )
        return True


class ShippoTrackingService:
    def __init__(self):
        self.api_key = settings.SHIPPO_API_KEY
        self.base_url = settings.SHIPPO_API_BASE.rstrip("/")
        self.session = requests.Session()
        # Ignore broken system proxy variables during local development so Shippo calls go direct.
        self.session.trust_env = False

    def fetch_tracking_status(self, *, carrier: str, tracking_number: str):
        if not self.api_key:
            raise RuntimeError("Shippo is not configured. Add SHIPPO_API_KEY to your environment.")

        response = self.session.get(
            f"{self.base_url}/tracks/{carrier}/{tracking_number}",
            headers={"Authorization": f"ShippoToken {self.api_key}"},
            timeout=20,
        )
        response.raise_for_status()
        return response.json()

    def normalize_tracking_payload(self, payload):
        tracking_status = payload.get("tracking_status") or {}
        tracking_history = payload.get("tracking_history") or []

        return {
            "carrier": payload.get("carrier") or payload.get("carrier_name") or "",
            "tracking_number": payload.get("tracking_number") or "",
            "tracking_url_provider": payload.get("tracking_url_provider") or "",
            "eta": payload.get("eta") or "",
            "status": tracking_status.get("status") or "unknown",
            "status_details": tracking_status.get("status_details") or "",
            "status_date": tracking_status.get("status_date") or "",
            "history": [
                {
                    "status": event.get("status") or "",
                    "status_details": event.get("status_details") or "",
                    "status_date": event.get("status_date") or "",
                    "location": ", ".join(
                        part
                        for part in [
                            (event.get("location") or {}).get("city"),
                            (event.get("location") or {}).get("state"),
                            (event.get("location") or {}).get("country"),
                        ]
                        if part
                    ),
                }
                for event in tracking_history
            ],
        }
