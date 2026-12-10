import React, { useState } from 'react';
import { ArrowLeft, CalendarDays, Clock, MapPin, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ConfirmModal, QrCodeSvg, StatusBadge } from '../components/UI';

export const BookingDetailPage: React.FC = () => {
  const { bookings, facilities, selectedBookingId, cancelBooking, navigate } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const booking = bookings.find((b) => b.id === selectedBookingId);
  if (!booking) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-sm text-[#6B6F6A]">Booking details not found.</p>
        <button
          type="button"
          onClick={() => navigate('my-bookings')}
          className="mt-4 h-11 rounded-full bg-[#111111] px-6 text-sm font-semibold text-white"
        >
          Back to My Bookings
        </button>
      </div>
    );
  }

  const facility = facilities.find((f) => f.id === booking.facilityId);
  const canCancel = booking.status === 'Confirmed' || booking.status === 'Pending';

  return (
    <div className="mx-auto w-full max-w-xl px-4 pb-24 pt-6 sm:px-6">
      <button
        type="button"
        onClick={() => navigate('my-bookings')}
        className="mb-5 inline-flex h-11 items-center gap-2 rounded-full border border-[#E0E0D8] bg-white px-4 text-sm font-semibold text-[#111111]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Bookings
      </button>

      <div className="rounded-[32px] border border-[#E0E0D8] bg-white p-6 card-shadow sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-sm font-bold text-[#111111]">{booking.code}</span>
          <StatusBadge status={booking.status} />
        </div>

        <h1 className="mt-3 font-heading text-2xl font-bold text-[#111111]">
          {facility?.name ?? 'Campus Facility'}
        </h1>

        {booking.status !== 'Cancelled' && (
          <div className="mt-6 flex justify-center">
            <QrCodeSvg code={booking.code} />
          </div>
        )}

        <div className="mt-6 space-y-3 rounded-2xl bg-[#F4F4F1] p-4 text-sm">
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-[#C0603A]" />
            <span>{facility?.location}</span>
          </div>
          <div className="flex items-center gap-3">
            <CalendarDays className="h-4 w-4 text-[#2F6B3D]" />
            <span>Date: {booking.date}</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 text-[#2F6B3D]" />
            <span>
              Slot: {booking.timeSlot} • {booking.sportType}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Users className="h-4 w-4 text-[#2F6B3D]" />
            <span>Players: {booking.peopleCount} People</span>
          </div>
          {booking.notes && (
            <div className="border-t border-[#E0E0D8] pt-2 text-xs text-[#6B6F6A]">
              Notes: {booking.notes}
            </div>
          )}
        </div>

        {canCancel && (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="mt-6 h-12 w-full rounded-full bg-[#D64545] text-sm font-semibold text-white transition hover:bg-[#B83535]"
          >
            Cancel Booking
          </button>
        )}
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Confirm Cancellation"
        description="A cancelled booking cannot be undone, though you can create a new reservation anytime."
        confirmLabel="Yes, Cancel"
        cancelLabel="Back"
        onConfirm={() => cancelBooking(booking.id)}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
};
