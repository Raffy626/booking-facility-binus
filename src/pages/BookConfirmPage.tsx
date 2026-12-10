import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Clock, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BookConfirmPage: React.FC = () => {
  const { facilities, bookingDraft, createBooking, navigate } = useApp();
  const [notes, setNotes] = useState('');

  if (!bookingDraft) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-sm text-[#6B6F6A]">No booking slot selected yet.</p>
        <button
          type="button"
          onClick={() => navigate('facilities')}
          className="mt-4 inline-flex h-11 items-center rounded-full bg-[#111111] px-6 text-sm font-semibold text-white"
        >
          Browse Facilities
        </button>
      </div>
    );
  }

  const facility = facilities.find((f) => f.id === bookingDraft.facilityId) ?? facilities[0];

  const handleConfirm = () => {
    const created = createBooking(bookingDraft, notes);
    if (created) {
      navigate('book-success', { bookingId: created.id });
    }
  };

  return (
    <div className="mx-auto w-full max-w-xl px-4 pb-28 pt-6 sm:px-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('book-slot', { facilityId: facility.id })}
          aria-label="Back to slot selection"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E0E0D8] bg-white text-[#111111]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="font-heading text-xl font-bold text-[#111111]">Confirm Booking</h1>
        <div className="w-11" />
      </div>

      <div className="mt-6 flex items-center gap-4 rounded-[24px] border border-[#E0E0D8] bg-white p-4 card-shadow">
        <img
          src={facility.images[0]}
          alt={facility.name}
          className="h-20 w-24 shrink-0 rounded-2xl object-cover"
        />
        <div>
          <span className="rounded-full bg-[#E6EDE3] px-2.5 py-0.5 text-[11px] font-semibold text-[#2F6B3D]">
            {facility.environment}
          </span>
          <h2 className="mt-1.5 font-heading text-base font-bold text-[#111111]">
            {facility.name}
          </h2>
          <p className="text-xs text-[#6B6F6A]">{facility.location}</p>
        </div>
      </div>

      <div className="mt-5 rounded-[24px] border border-[#E0E0D8] bg-white p-5 card-shadow">
        <h2 className="font-heading text-base font-bold text-[#111111]">Your Booking</h2>

        <div className="mt-4 space-y-4 divide-y divide-[#E0E0D8]">
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-3">
              <CalendarDays className="h-4 w-4 text-[#6B6F6A]" />
              <div>
                <p className="text-xs text-[#6B6F6A]">Date</p>
                <p className="text-sm font-semibold text-[#111111]">{bookingDraft.date}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('book-slot', { facilityId: facility.id })}
              className="text-sm font-semibold text-[#5B9BD5] hover:underline"
            >
              Edit
            </button>
          </div>

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-[#6B6F6A]" />
              <div>
                <p className="text-xs text-[#6B6F6A]">Time &amp; Sport</p>
                <p className="text-sm font-semibold text-[#111111]">
                  {bookingDraft.timeSlot} • {bookingDraft.sportType}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('book-slot', { facilityId: facility.id })}
              className="text-sm font-semibold text-[#5B9BD5] hover:underline"
            >
              Edit
            </button>
          </div>

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <Users className="h-4 w-4 text-[#6B6F6A]" />
              <div>
                <p className="text-xs text-[#6B6F6A]">Players</p>
                <p className="text-sm font-semibold text-[#111111]">
                  {bookingDraft.peopleCount} People
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('book-slot', { facilityId: facility.id })}
              className="text-sm font-semibold text-[#5B9BD5] hover:underline"
            >
              Edit
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[24px] border border-[#E0E0D8] bg-white p-5 card-shadow">
        <label htmlFor="booking-notes" className="block text-sm font-semibold text-[#111111]">
          Activity Notes (Optional)
        </label>
        <input
          id="booking-notes"
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Student club practice or class match"
          className="mt-2 h-11 w-full rounded-[14px] border border-[#E0E0D8] bg-[#F4F4F1] px-4 text-sm text-[#111111]"
        />
      </div>

      <div className="mt-5 rounded-[24px] border border-[#E0E0D8] bg-[#E6EDE3]/60 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6B3D]" />
          <div>
            <h3 className="font-heading text-sm font-bold text-[#111111]">
              Cancellation &amp; Fee Policy
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6B6F6A]">
              Campus sports facilities are free for active BINUS @Malang members. Cancellations
              should be made at least 1 day (H-1) prior so the slot reopens for other students.
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleConfirm}
        className="mt-6 inline-flex h-14 w-full items-center justify-between rounded-full bg-[#111111] pl-6 pr-2 text-sm font-semibold text-white shadow-lg transition hover:bg-[#262626]"
      >
        <span>Confirm Reservation</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D2E34B] text-[#111111]">
          <ArrowRight className="h-5 w-5" />
        </span>
      </button>
    </div>
  );
};
