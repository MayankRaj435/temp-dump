"use client";

import { useTransition } from "react";
import { updateBookingStatus } from "@/lib/actions/booking";

export default function BookingStatusForm({ bookingId, status }) {
  const [pending, startTransition] = useTransition();

  function update(newStatus) {
    startTransition(async () => {
      await updateBookingStatus(bookingId, newStatus);
    });
  }

  if (status === "cancelled") return <span className="text-ink/40">—</span>;

  return (
    <div className="flex gap-2">
      {status === "pending" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => update("confirmed")}
          className="text-xs uppercase text-emerald hover:underline"
        >
          Confirm
        </button>
      )}
      {status !== "cancelled" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => update("cancelled")}
          className="text-xs uppercase text-red-600 hover:underline"
        >
          Cancel
        </button>
      )}
    </div>
  );
}
