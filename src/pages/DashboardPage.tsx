import React from 'react';
import { ArrowUpRight, CalendarDays, Clock, MapPin, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPORT_CATEGORIES } from '../data/mockData';
import { SportIcon, StatusBadge } from '../components/UI';

export const DashboardPage: React.FC = () => {
  const { currentUser, facilities, bookings, navigate } = useApp();

  if (!currentUser) return null;

  const userBookings = bookings.filter(
    (b) => b.userId === currentUser.id && (b.status === 'Confirmed' || b.status === 'Pending')
  );
  const popularFacilities = facilities.filter((f) => f.isActive).slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pb-24 pt-6 sm:px-6 lg:px-8">
      <section className="flex flex-col justify-between gap-4 rounded-[32px] bg-[#111111] p-6 text-white card-shadow sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-block rounded-full bg-[#D2E34B] px-3 py-1 text-xs font-semibold capitalize text-[#111111]">
            {currentUser.role} • {currentUser.identifier}
          </span>
          <h1 className="mt-3 font-heading text-2xl font-semibold sm:text-3xl">
            Hello, {currentUser.name}!
          </h1>
          <p className="mt-1 text-sm text-white/75">
            Ready to play today? Pick your favorite sport or check your upcoming reservations.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('facilities')}
          className="inline-flex h-12 shrink-0 items-center gap-3 self-start rounded-full bg-white pl-5 pr-1.5 text-sm font-semibold text-[#111111] transition hover:bg-[#F4F4F1] sm:self-auto"
        >
          <span>Find a Court</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold text-[#111111] sm:text-xl">
            Sport Categories
          </h2>
          <button
            type="button"
            onClick={() => navigate('facilities', { sportFilter: 'All' })}
            className="text-sm font-semibold text-[#2F6B3D] hover:underline"
          >
            View All
          </button>
        </div>

        <div className="no-scrollbar mt-4 flex gap-4 overflow-x-auto pb-2">
          {SPORT_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => navigate('facilities', { sportFilter: cat.name })}
              className="group flex shrink-0 flex-col items-center gap-2"
            >
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-full border transition ${
                  idx === 0
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E0E0D8] bg-[#E6EDE3] text-[#111111] group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#D2E34B]'
                }`}
              >
                <SportIcon sport={cat.name} className="h-6 w-6" />
              </span>
              <span className="text-xs font-semibold text-[#111111]">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold text-[#111111] sm:text-xl">
            Upcoming Bookings ({userBookings.length})
          </h2>
          <button
            type="button"
            onClick={() => navigate('my-bookings')}
            className="text-sm font-semibold text-[#2F6B3D] hover:underline"
          >
            Manage Bookings
          </button>
        </div>

        {userBookings.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-[#E0E0D8] bg-white p-8 text-center">
            <p className="text-sm font-medium text-[#6B6F6A]">
              You have no upcoming sports reservations.
            </p>
            <button
              type="button"
              onClick={() => navigate('facilities')}
              className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-[#111111] px-5 text-sm font-semibold text-white"
            >
              Book a Facility Now
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {userBookings.slice(0, 2).map((booking) => {
              const fac = facilities.find((f) => f.id === booking.facilityId);
              return (
                <div
                  key={booking.id}
                  onClick={() => navigate('booking-detail', { bookingId: booking.id })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') navigate('booking-detail', { bookingId: booking.id });
                  }}
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-3xl border border-[#E0E0D8] bg-white p-4 card-shadow card-shadow-hover"
                >
                  <div className="flex items-center gap-4">
                    {fac && (
                      <img
                        src={fac.images[0]}
                        alt={fac.name}
                        className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                      />
                    )}
                    <div>
                      <StatusBadge status={booking.status} />
                      <h3 className="mt-2 font-heading text-base font-semibold text-[#111111]">
                        {fac?.name ?? 'Campus Facility'}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#6B6F6A]">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {booking.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {booking.timeSlot}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E0E0D8] text-[#111111]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold text-[#111111] sm:text-xl">
            Popular Facilities
          </h2>
          <button
            type="button"
            onClick={() => navigate('facilities')}
            className="text-sm font-semibold text-[#2F6B3D] hover:underline"
          >
            All Facilities
          </button>
        </div>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularFacilities.map((facility) => (
            <article
              key={facility.id}
              onClick={() => navigate('facility-detail', { facilityId: facility.id })}
              className="group cursor-pointer overflow-hidden rounded-[24px] border border-[#E0E0D8] bg-white p-2.5 card-shadow card-shadow-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
                <img
                  src={facility.images[0]}
                  alt={facility.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                  {facility.openHours}
                </span>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-semibold text-[#111111]">
                    {facility.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111]">
                    <Star className="h-3.5 w-3.5 fill-[#F2A93B] text-[#F2A93B]" />
                    {facility.rating}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6B6F6A]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{facility.location}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
