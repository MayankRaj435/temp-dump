import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import GoldFrame from "@/components/brand/GoldFrame";
import { format } from "date-fns";
import { signOut } from "@/lib/actions/auth";
import CancelBookingButton from "@/components/book/CancelBookingButton";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "My Account",
};

export default async function AccountPage() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: bookings } = await supabase
    .from("bookings")
    .select("*, services(name, duration_mins)")
    .eq("user_id", user.id)
    .order("starts_at", { ascending: false });

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <div className="mx-auto max-w-2xl flex-1 px-4 py-16 md:px-6">
        <h1 className="font-display text-3xl text-magenta">My Account</h1>
        <p className="mt-2 text-ink/70">{user.email}</p>

        <form action={signOut} className="mt-4">
          <button
            type="submit"
            className="text-sm uppercase tracking-wider text-gold hover:text-magenta"
          >
            Sign out
          </button>
        </form>

        <GoldFrame className="mt-10">
          <h2 className="font-display text-xl text-emerald">Your bookings</h2>
          {!bookings?.length ? (
            <p className="mt-4 text-ink/50">No bookings yet.</p>
          ) : (
            <ul className="mt-6 space-y-4">
              {bookings.map((b) => (
                <li
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 pb-4"
                >
                  <div>
                    <p className="font-medium">{b.services?.name}</p>
                    <p className="text-sm text-ink/60">
                      {format(new Date(b.starts_at), "PPp")}
                    </p>
                    <span
                      className={`mt-1 inline-block text-xs uppercase tracking-wider ${
                        b.status === "confirmed"
                          ? "text-emerald"
                          : b.status === "cancelled"
                            ? "text-ink/40"
                            : "text-gold"
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                  {b.status === "pending" && (
                    <CancelBookingButton bookingId={b.id} />
                  )}
                </li>
              ))}
            </ul>
          )}
        </GoldFrame>
      </div>
      <Footer />
    </div>
  );
}
