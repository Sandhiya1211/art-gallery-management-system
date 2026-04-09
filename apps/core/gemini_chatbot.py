import os

import google.generativeai as genai


API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
MODEL_NAME = "models/gemini-1.5-flash"

if API_KEY:
    genai.configure(api_key=API_KEY)
    model = genai.GenerativeModel(MODEL_NAME)
else:
    model = None


def _local_fallback_response(user_message):
    message = (user_message or "").strip()
    if not message:
        return "Hi! Ask me about buying, selling, renting, payments, or dashboard help on Artly."

    lower_message = message.lower()

    if any(word in lower_message for word in ["hi", "hello", "hey"]):
        return (
            "Hello! I am your Artly assistant. I can help you discover artworks, "
            "understand buying/renting, and guide you with account or payment steps."
        )
    if any(word in lower_message for word in ["buy", "purchase"]):
        return (
            "To buy art, open the Buy page, select an artwork, then use Checkout. "
            "If needed, I can also explain cart and payment steps."
        )
    if any(word in lower_message for word in ["rent", "rental"]):
        return (
            "To rent an artwork, open the Rent page, choose a piece, and submit the rental booking form."
        )
    if any(word in lower_message for word in ["sell", "artist"]):
        return (
            "To sell on Artly, open the Sell page, upload artwork details, and publish your listing."
        )
    if any(word in lower_message for word in ["payment", "checkout", "razorpay"]):
        return (
            "For payment, start checkout from Buy/Cart. In test mode, you can use the manual test payment option."
        )

    return (
        "I can help with Artly features like Buy, Rent, Sell, Cart, Dashboard, and Payments. "
        "Tell me what you want to do, and I will guide you step by step."
    )


def get_ai_response(user_message):
    message = (user_message or "").strip()
    if not message:
        return "Please type a message so I can help you."

    if model is None:
        return _local_fallback_response(message)

    try:
        prompt = (
            "You are Artly's AI assistant for an art marketplace. "
            "Give clear, short, friendly responses focused on buying, selling, renting, "
            "cart, account, and checkout support.\n\n"
            f"User: {message}"
        )
        response = model.generate_content(prompt)
        text = getattr(response, "text", None)
        if text and text.strip():
            return text.strip()
        return _local_fallback_response(message)
    except Exception as error:
        print("GEMINI ERROR:", error)
        return _local_fallback_response(message)
