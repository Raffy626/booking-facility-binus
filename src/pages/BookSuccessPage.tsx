import React from 'react';
import { CalendarDays, CheckCircle2, Clock, MapPin, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QrCodeSvg, StatusBadge } from '../components/UI';

export const BookSuccessPage: React.FC = () => {
  const { bookings, facilities, selectedBookingId, navigate } = useApp();
  const booking = bookings.find((b) => b.id === selectedBookingId) ?? bookings[0];

  if (!booking) return null;
  const facility = facilities.find((f) => f.id === booking.facilityId);

  return (
    <div className="mx-auto w-full max-w-lg px-4 pb-24 pt-8 sm:px-6">
      <div className="rounded-[32px] border border-[#E0E0D8] bg-white p-6 text-center card-shadow sm:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2E9E5B]/15 text-[#2E9E5B]">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        <h1 className="mt-4 font-heading text-2xl font-bold text-[#111111]">
          Booking Confirmed!
        </h1>
        <p className="mt-1.5 text-sm text-[#6B6F6A]">
          Show this QR code to the court officer when checking in on site.
        </p>

        <div className="mt-5 flex justify-center">
          <QrCodeSvg code={booking.code} />
        </div>

        <div className="mt-6 rounded-2xl bg-[#F4F4F1] p-4 text-left">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#6B6F6A]">Status</span>
            <StatusBadge status={booking.status} />
          </div>
          <h2 className="mt-3 font-heading text-base font-bold text-[#111111]">
            {facility?.name ?? 'Campus Facility'}
          </h2>
          <div className="mt-2 space-y-1.5 text-xs text-[#6B6F6A]">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" />
              {facility?.location}
            </p>
            <p className="flex items-center gap-2">
              <CalendarDays className="h-3.5 w-3.5" />
              {booking.date}
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" />
              {booking.timeSlot} ({booking.sportType})
            </p>
            <p className="flex items-center gap-2">
              <Users className="h-3.5 w-3.5" />
              {booking.peopleCount} People
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate('my-bookings')}
            className="h-12 flex-1 rounded-full bg-[#111111] px-5 text-sm font-semibold text-white transition hover:bg-[#262626]"
          >
            View My Bookings
          </button>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="h-12 flex-1 rounded-full border border-[#111111] px-5 text-sm font-semibold text-[#111111] transition hover:bg-[#F4F4F1]"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
