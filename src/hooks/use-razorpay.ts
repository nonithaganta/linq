import { useState } from "react";
import { supabase } from "@/lib/supabase";

interface CreateOrderResponse {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
}

interface VerifyPaymentResponse {
  success: boolean;
  verified: boolean;
  payment_id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: string;
  plan?: string;
  expiry?: string;
}

async function getFunctionErrorMessage(error: unknown, fallback: string) {
  if (!error || typeof error !== "object") return fallback;

  const functionError = error as {
    message?: string;
    context?: Response;
  };

  if (functionError.context) {
    try {
      const payload = await functionError.context.clone().json();
      if (typeof payload?.error === "string") return payload.error;
    } catch {
      // The response was not JSON; use the SDK message below.
    }
  }

  if (
    functionError.message === "Failed to send a request to the Edge Function"
  ) {
    return "Payment service is unavailable. Verify the Supabase URL, deploy the payment functions, and try again.";
  }

  return functionError.message || fallback;
}

export function useRazorpay() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createOrder = async (
    amount: number,
    receipt?: string,
  ): Promise<CreateOrderResponse> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: supabaseError } = await supabase.functions.invoke(
        "create-order",
        {
          body: { amount, currency: "INR", receipt },
        },
      );

      if (supabaseError) throw supabaseError;
      if (!data?.id)
        throw new Error("Payment service returned an invalid order.");

      return data;
    } catch (err) {
      const message = await getFunctionErrorMessage(
        err,
        "Failed to create order",
      );
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const verifyPayment = async (
    razorpay_order_id: string,
    razorpay_payment_id: string,
    razorpay_signature: string,
    planType?: string,
  ): Promise<VerifyPaymentResponse> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: supabaseError } = await supabase.functions.invoke(
        "verify-payment",
        {
          body: {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            planType,
          },
        },
      );

      if (supabaseError) throw supabaseError;
      if (!data?.success)
        throw new Error(data?.error || "Payment could not be verified.");

      return data;
    } catch (err) {
      const message = await getFunctionErrorMessage(
        err,
        "Failed to verify payment",
      );
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    createOrder,
    verifyPayment,
    loading,
    error,
  };
}
