import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import BookingStatusForm from "@/components/admin/BookingStatusForm";

export default async function AdminBookingsPage() {
  const supabase = await createClient();
  const { data: bookings } = await supabase
    .from("bookings")
    .select("*, services(name)")
    .order("starts_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-3xl text-magenta">Bookings</h1>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gold/40 text-xs uppercase tracking-wider text-gold">
              <th className="py-3 pr-4">Service</th>
              <th className="py-3 pr-4">When</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(bookings || []).map((b) => (
              <tr key={b.id} className="border-b border-gold/20">
                <td className="py-4 pr-4">{b.services?.name}</td>
                <td className="py-4 pr-4">
                  {format(new Date(b.starts_at), "PPp")}
                </td>
                <td className="py-4 pr-4 capitalize">{b.status}</td>
                <td className="py-4">
                  <BookingStatusForm bookingId={b.id} status={b.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!bookings?.length && (
          <p className="mt-8 text-ink/50">No bookings yet.</p>
        )}
      </div>
    </div>
  );
}
