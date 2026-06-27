import { useCallback, useEffect, useRef } from "react";

export interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  image?: string;
  prefill?: RazorpayCheckoutProps["prefill"];
  theme: { color: string };
  handler: (response: RazorpaySuccessResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayCheckoutProps {
  amount: number;
  currency?: string;
  orderId: string;
  name?: string;
  description?: string;
  image?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  onSuccess: (response: RazorpaySuccessResponse) => void;
  onFailure: (error: unknown) => void;
  onClose?: () => void;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open: () => void };
  }
}

export function RazorpayCheckout({
  amount,
  currency = "INR",
  orderId,
  name = "GoTogetherRides",
  description = "Payment for ride matching",
  image,
  prefill,
  onSuccess,
  onFailure,
  onClose,
}: RazorpayCheckoutProps) {
  const onSuccessRef = useRef(onSuccess);
  const onFailureRef = useRef(onFailure);
  const onCloseRef = useRef(onClose);
  onSuccessRef.current = onSuccess;
  onFailureRef.current = onFailure;
  onCloseRef.current = onClose;

  const initializeRazorpay = useCallback(() => {
    const options: RazorpayOptions = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount,
      currency,
      name,
      description,
      order_id: orderId,
      image,
      prefill,
      theme: {
        color: "#6366f1",
      },
      handler: (response) => onSuccessRef.current(response),
      modal: {
        ondismiss: () => onCloseRef.current?.(),
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  }, [amount, currency, description, image, name, orderId, prefill]);

  useEffect(() => {
    if (!import.meta.env.VITE_RAZORPAY_KEY_ID) {
      onFailureRef.current(new Error("Razorpay public key is not configured"));
      return;
    }

    if (window.Razorpay) {
      initializeRazorpay();
      return;
    }

    // Load Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      initializeRazorpay();
    };
    script.onerror = () => {
      onFailureRef.current(
        new Error("Failed to load Razorpay checkout script"),
      );
    };
    document.body.appendChild(script);

    return () => script.remove();
  }, [initializeRazorpay]);

  return null;
}
