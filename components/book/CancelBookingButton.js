"use client";

import { useTransition } from "react";
import { cancelBooking } from "@/lib/actions/booking";

export default function CancelBookingButton({ bookingId }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await cancelBooking(bookingId);
        })
      }
      className="text-xs uppercase tracking-wider text-red-600 hover:underline"
    >
      {pending ? "Cancelling…" : "Cancel"}
    </button>
  );
}
