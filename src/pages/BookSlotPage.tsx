import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PEOPLE_OPTIONS, TIME_SLOTS, TODAY_STR } from '../data/mockData';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const DAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const BookSlotPage: React.FC = () => {
  const {
    facilities,
    selectedFacilityId,
    bookingDraft,
    setBookingDraft,
    isSlotTaken,
    navigate,
    showToast,
  } = useApp();

  const facility = facilities.find((f) => f.id === selectedFacilityId) ?? facilities[0];

  const todayDate = new Date();
  const [viewYear, setViewYear] = useState(todayDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(todayDate.getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(bookingDraft?.date || TODAY_STR);
  const [selectedSlot, setSelectedSlot] = useState<string>(bookingDraft?.timeSlot || '');
  const [peopleCount, setPeopleCount] = useState<number>(
    bookingDraft?.peopleCount || Math.min(4, facility.capacity)
  );

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(d);
    return cells;
  }, [viewYear, viewMonth]);

  const toDateStr = (day: number) => {
    const m = String(viewMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${viewYear}-${m}-${d}`;
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const validPeopleOptions = PEOPLE_OPTIONS.filter((n) => n <= facility.capacity);
  if (!validPeopleOptions.includes(facility.capacity)) {
    validPeopleOptions.push(facility.capacity);
  }

  const handleConfirm = () => {
    if (!selectedDate) {
      showToast('Please select a booking date first.', 'error');
      return;
    }
    if (!selectedSlot) {
      showToast('Please select an available time slot.', 'error');
      return;
    }
    if (isSlotTaken(facility.id, selectedDate, selectedSlot)) {
      showToast('This slot is already taken. Please pick another.', 'error');
      return;
    }

    setBookingDraft({
      facilityId: facility.id,
      sportType: bookingDraft?.sportType ?? facility.sportTypes[0],
      date: selectedDate,
      timeSlot: selectedSlot,
      peopleCount,
    });
    navigate('book-confirm');
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#E9E2D5] px-4 pb-28 pt-6 sm:px-6">
      <div className="mx-auto w-full max-w-xl">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('facility-detail', { facilityId: facility.id })}
            aria-label="Back to facility details"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#111111] shadow-sm transition hover:scale-105"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="text-center">
            <h1 className="font-heading text-xl font-bold text-[#111111]">Book Your Slot</h1>
            <p className="text-xs font-medium text-[#6B6F6A]">{facility.name}</p>
          </div>
          <div className="w-11" />
        </div>

        <div className="mt-6 rounded-[28px] bg-white p-5 card-shadow sm:p-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0E0D8] text-[#111111] hover:bg-[#F4F4F1]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h2 className="font-heading text-base font-bold text-[#111111]">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </h2>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0E0D8] text-[#111111] hover:bg-[#F4F4F1]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 text-center">
            {DAY_HEADERS.map((day) => (
              <span key={day} className="py-1 text-xs font-semibold text-[#6B6F6A]">
                {day}
              </span>
            ))}

            {calendarDays.map((day, idx) => {
              if (!day) return <div key={`empty-${idx}`} />;
              const dateStr = toDateStr(day);
              const isPast = dateStr < TODAY_STR;
              const isSelected = dateStr === selectedDate;
              const isToday = dateStr === TODAY_STR;

              return (
                <button
                  key={dateStr}
                  type="button"
                  disabled={isPast}
                  onClick={() => {
                    setSelectedDate(dateStr);
                    setSelectedSlot('');
                  }}
                  className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition ${
                    isSelected
                      ? 'bg-[#111111] text-white'
                      : isPast
                        ? 'cursor-not-allowed text-[#6B6F6A]/35'
                        : isToday
                          ? 'bg-[#F4F4F1] text-[#111111] ring-1 ring-[#111111]/25 hover:bg-[#E6EDE3]'
                          : 'text-[#111111] hover:bg-[#E6EDE3]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-[#111111]">Time Slot</h2>
            <span className="text-xs font-medium text-[#6B6F6A]">Date: {selectedDate}</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {TIME_SLOTS.map((slot) => {
              const taken = isSlotTaken(facility.id, selectedDate, slot);
              const active = selectedSlot === slot;

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={taken}
                  onClick={() => setSelectedSlot(slot)}
                  className={`h-11 rounded-[14px] px-3 text-xs font-semibold transition sm:text-sm ${
                    taken
                      ? 'cursor-not-allowed bg-white/45 text-[#6B6F6A]/55 line-through'
                      : active
                        ? 'bg-[#111111] text-white shadow-md'
                        : 'bg-white text-[#111111] hover:bg-[#E6EDE3]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <h2 className="font-heading text-base font-bold text-[#111111]">No. of People</h2>
          <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1">
            {validPeopleOptions.map((num) => {
              const active = peopleCount === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPeopleCount(num)}
                  className={`flex h-11 min-w-[52px] shrink-0 items-center justify-center rounded-full px-4 text-sm font-semibold transition ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'bg-white text-[#111111] hover:bg-[#E6EDE3]'
                  }`}
                >
                  {String(num).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          className="mt-8 inline-flex h-14 w-full items-center justify-between rounded-full bg-[#111111] pl-6 pr-2 text-sm font-semibold text-white shadow-lg transition hover:bg-[#262626]"
        >
          <span>Confirm Booking</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D2E34B] text-[#111111]">
            <ArrowRight className="h-5 w-5" />
          </span>
        </button>
      </div>
    </div>
  );
};
