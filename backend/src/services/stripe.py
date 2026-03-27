"""Stripe service for payment processing."""

from typing import Any, Dict, Optional

import stripe

from src.config import get_settings


class StripeService:
    """Service for Stripe payment processing."""
    
    def __init__(self):
        self.settings = get_settings()
        stripe.api_key = self.settings.STRIPE_SECRET_KEY
        self.publishable_key = self.settings.STRIPE_PUBLISHABLE_KEY
    
    async def create_payment_intent(
        self,
        amount: int,
        currency: str = "usd",
        metadata: Optional[Dict[str, str]] = None,
        customer_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Create a payment intent."""
        params = {
            "amount": amount,
            "currency": currency,
            "metadata": metadata or {},
            "automatic_payment_methods": {"enabled": True},
        }
        
        if customer_id:
            params["customer"] = customer_id
        
        intent = stripe.PaymentIntent.create(**params)
        
        return {
            "client_secret": intent.client_secret,
            "id": intent.id,
            "status": intent.status,
        }
    
    async def retrieve_payment_intent(self, payment_intent_id: str) -> Dict[str, Any]:
        """Retrieve a payment intent."""
        intent = stripe.PaymentIntent.retrieve(payment_intent_id)
        
        return {
            "id": intent.id,
            "amount": intent.amount,
            "currency": intent.currency,
            "status": intent.status,
            "metadata": intent.metadata,
        }
    
    async def create_customer(
        self,
        email: str,
        name: Optional[str] = None,
        metadata: Optional[Dict[str, str]] = None,
    ) -> Dict[str, Any]:
        """Create a Stripe customer."""
        params = {
            "email": email,
            "metadata": metadata or {},
        }
        
        if name:
            params["name"] = name
        
        customer = stripe.Customer.create(**params)
        
        return {
            "id": customer.id,
            "email": customer.email,
        }
    
    async def create_refund(
        self,
        payment_intent_id: str,
        amount: Optional[int] = None,
        reason: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Create a refund."""
        params = {
            "payment_intent": payment_intent_id,
        }
        
        if amount:
            params["amount"] = amount
        
        if reason:
            params["reason"] = reason
        
        refund = stripe.Refund.create(**params)
        
        return {
            "id": refund.id,
            "amount": refund.amount,
            "status": refund.status,
        }
    
    def construct_webhook_event(
        self,
        payload: bytes,
        sig_header: str,
    ) -> Dict[str, Any]:
        """Construct and verify a webhook event."""
        event = stripe.Webhook.construct_event(
            payload,
            sig_header,
            self.settings.STRIPE_WEBHOOK_SECRET,
        )
        
        return {
            "type": event.type,
            "data": event.data.object,
        }


# Singleton instance
_stripe_service: Optional[StripeService] = None


def get_stripe_service() -> StripeService:
    """Get or create Stripe service singleton."""
    global _stripe_service
    if _stripe_service is None:
        _stripe_service = StripeService()
    return _stripe_service
