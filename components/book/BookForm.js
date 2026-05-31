"use client";

import { useState, useTransition, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { format, setHours, setMinutes, addDays, isBefore, isAfter, startOfDay } from "date-fns";
import { createBooking } from "@/lib/actions/booking";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Input";
const TIME_SLOTS = [
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

export default function BookForm({ services, isLoggedIn }) {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(services[0]?.id || "");
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [booked, setBooked] = useState([]);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const stepTransition = reduced ? { duration: 0 } : { duration: 0.45, ease };

  useEffect(() => {
    if (!date) return;
    const d = format(date, "yyyy-MM-dd");
    fetch(`/api/bookings/availability?date=${d}`)
      .then((r) => r.json())
      .then((data) => setBooked(data.booked || []))
      .catch(() => setBooked([]));
  }, [date]);

  if (!isLoggedIn) {
    return (
      <div className="text-center py-8">
        <p className="text-ink/70">Please sign in to book a session.</p>
        <Button href="/login?redirect=%2Fbook" className="mt-6">
          Sign in
        </Button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center py-8">
        <h3 className="font-display text-2xl text-emerald">Booking requested</h3>
        <p className="mt-2 text-ink/70">
          Your appointment is pending confirmation. View it in your account.
        </p>
        <Button href="/account" className="mt-6" variant="secondary">
          My bookings
        </Button>
      </div>
    );
  }

  const selectedService = services.find((s) => s.id === serviceId);

  function slotTaken(slot) {
    if (!date) return false;
    const [h, m] = slot.split(":").map(Number);
    const dt = setMinutes(setHours(date, h), m);
    return booked.some(
      (b) => new Date(b).getTime() === dt.getTime()
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!date || !time) {
      setError("Please select date and time.");
      return;
    }
    const [h, m] = time.split(":").map(Number);
    const startsAt = setMinutes(setHours(date, h), m);

    const formData = new FormData();
    formData.set("serviceId", serviceId);
    formData.set("startsAt", startsAt.toISOString());
    formData.set("notes", e.target.notes?.value || "");

    startTransition(async () => {
      const result = await createBooking(formData);
      if (result.error) setError(result.error);
      else setDone(true);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={stepTransition}
          >
            <p className="mb-4 text-sm uppercase tracking-wider text-gold">
              Step 1 — Choose service
            </p>
            <div className="space-y-3">
              {services.map((s) => (
                <label
                  key={s.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition ${
                    serviceId === s.id
                      ? "border-magenta bg-magenta/5"
                      : "border-gold/40 hover:border-emerald"
                  }`}
                >
                  <input
                    type="radio"
                    name="service"
                    value={s.id}
                    checked={serviceId === s.id}
                    onChange={() => setServiceId(s.id)}
                    className="mt-1"
                  />
                  <div>
                    <p className="font-medium text-ink">{s.name}</p>
                    <p className="text-sm text-ink/60">{s.description}</p>
                    <p className="mt-1 text-xs text-gold">{s.duration_mins} min</p>
                  </div>
                </label>
              ))}
            </div>
            <Button
              type="button"
              className="mt-6"
              onClick={() => serviceId && setStep(2)}
              disabled={!serviceId}
            >
              Continue
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={stepTransition}
          >
            <p className="mb-4 text-sm uppercase tracking-wider text-gold">
              Step 2 — Pick date & time
            </p>
            {selectedService && (
              <p className="mb-4 text-sm text-ink/70">
                {selectedService.name} · {selectedService.duration_mins} minutes
              </p>
            )}
            <DayPicker
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(d) =>
                isBefore(d, startOfDay(new Date())) ||
                isAfter(d, addDays(new Date(), 60))
              }
              className="mx-auto rounded-sm border border-gold/30 bg-white/80 p-4"
            />
            {date && (
              <div className="mt-6">
                <p className="mb-2 text-sm text-ink/70">Available times</p>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      disabled={slotTaken(slot)}
                      onClick={() => setTime(slot)}
                      className={`rounded-sm px-4 py-2 text-sm border transition ${
                        time === slot
                          ? "border-magenta bg-magenta text-white"
                          : slotTaken(slot)
                            ? "border-gray-200 text-gray-300 cursor-not-allowed"
                            : "border-gold/40 hover:border-emerald"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <Textarea label="Notes (optional)" name="notes" className="mt-6" />
            <div className="mt-6 flex gap-3">
              <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button type="submit" disabled={pending || !date || !time}>
                {pending ? "Booking…" : "Request booking"}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <p className="text-xs text-ink/50">
        No payment required. We will confirm your appointment by email.
      </p>
    </form>
  );
}
