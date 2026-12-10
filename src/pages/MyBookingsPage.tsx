import React, { useState } from 'react';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ConfirmModal, StatusBadge } from '../components/UI';

type TabKey = 'upcoming' | 'completed' | 'cancelled';

export const MyBookingsPage: React.FC = () => {
  const { currentUser, bookings, facilities, cancelBooking, navigate } = useApp();
  const [activeTab, setActiveTab] = useState<TabKey>('upcoming');
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null);

  if (!currentUser) return null;

  const userBookings = bookings.filter((b) => b.userId === currentUser.id);

  const filtered = userBookings.filter((b) => {
    if (activeTab === 'upcoming') {
      return b.status === 'Confirmed' || b.status === 'Pending';
    }
    if (activeTab === 'completed') return b.status === 'Completed';
    return b.status === 'Cancelled';
  });

  return (
    <div className="mx-auto w-full max-w-[960px] px-4 pb-24 pt-6 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[#111111] sm:text-3xl">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-[#6B6F6A]">
            Track your active schedules, QR check-in passes, and reservation history.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('facilities')}
          className="inline-flex h-11 items-center self-start rounded-full bg-[#111111] px-5 text-sm font-semibold text-white"
        >
          + New Booking
        </button>
      </div>

      <div className="mt-6 flex gap-2 rounded-full border border-[#E0E0D8] bg-white p-1.5">
        {(
          [
            { key: 'upcoming', label: 'Upcoming' },
            { key: 'completed', label: 'Completed' },
            { key: 'cancelled', label: 'Cancelled' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`h-10 flex-1 rounded-full text-sm font-semibold transition ${
              activeTab === tab.key
                ? 'bg-[#111111] text-white'
                : 'text-[#6B6F6A] hover:text-[#111111]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-[28px] border border-dashed border-[#E0E0D8] bg-white p-12 text-center">
          <p className="font-heading text-base font-semibold text-[#111111]">
            No reservations in this tab
          </p>
          <p className="mt-1 text-sm text-[#6B6F6A]">
            Book a campus sports facility to see your schedule here.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((booking) => {
            const fac = facilities.find((f) => f.id === booking.facilityId);
            const canCancel = booking.status === 'Confirmed' || booking.status === 'Pending';

            return (
              <div
                key={booking.id}
                className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#E0E0D8] bg-white p-4 card-shadow sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex items-start gap-4">
                  {fac && (
                    <img
                      src={fac.images[0]}
                      alt={fac.name}
                      className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                    />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={booking.status} />
                      <span className="font-mono text-xs font-semibold text-[#6B6F6A]">
                        {booking.code}
                      </span>
                    </div>
                    <h2 className="mt-2 font-heading text-base font-bold text-[#111111]">
                      {fac?.name ?? 'Campus Facility'}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#6B6F6A]">
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {booking.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {booking.timeSlot}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {booking.sportType}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 sm:shrink-0">
                  <button
                    type="button"
                    onClick={() => navigate('booking-detail', { bookingId: booking.id })}
                    className="h-10 rounded-full border border-[#111111] px-4 text-xs font-semibold text-[#111111] transition hover:bg-[#F4F4F1]"
                  >
                    Details
                  </button>
                  {canCancel && (
                    <button
                      type="button"
                      onClick={() => setCancelTargetId(booking.id)}
                      className="h-10 rounded-full bg-[#D64545] px-4 text-xs font-semibold text-white transition hover:bg-[#B83535]"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmModal
        open={Boolean(cancelTargetId)}
        title="Cancel Reservation?"
        description="Are you sure you want to cancel this booking? The time slot will immediately reopen for other users."
        confirmLabel="Yes, Cancel Booking"
        cancelLabel="Close"
        onConfirm={() => {
          if (cancelTargetId) cancelBooking(cancelTargetId);
        }}
        onClose={() => setCancelTargetId(null)}
      />
    </div>
  );
};
