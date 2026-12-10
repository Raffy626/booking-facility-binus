import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Heart,
  MapPin,
  Share2,
  ShieldAlert,
  Star,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SportIcon } from '../components/UI';

export const FacilityDetailPage: React.FC = () => {
  const {
    facilities,
    selectedFacilityId,
    favorites,
    toggleFavorite,
    navigate,
    showToast,
    setBookingDraft,
  } = useApp();

  const facility = facilities.find((f) => f.id === selectedFacilityId) ?? facilities[0];
  const [activeImage, setActiveImage] = useState(0);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [selectedSport, setSelectedSport] = useState(facility.sportTypes[0]);

  const isFav = favorites.includes(facility.id);
  const displayedAmenities = showAllAmenities
    ? facility.amenities
    : facility.amenities.slice(0, 4);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast(`Link for "${facility.name}" copied to clipboard!`, 'info');
  };

  const handleStartBooking = () => {
    setBookingDraft({
      facilityId: facility.id,
      sportType: selectedSport,
      date: '',
      timeSlot: '',
      peopleCount: Math.min(4, facility.capacity),
    });
    navigate('book-slot', { facilityId: facility.id });
  };

  return (
    <div className="mx-auto w-full max-w-[1040px] px-4 pb-28 pt-5 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[32px] bg-[#111111] card-shadow">
        <div className="relative aspect-[16/10] w-full sm:aspect-[16/8]">
          <img
            src={facility.images[activeImage] ?? facility.images[0]}
            alt={facility.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25" />

          <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('facilities')}
              aria-label="Back to facilities"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-md transition hover:scale-105"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(facility.id)}
                aria-label="Favorite"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-md transition hover:scale-105"
              >
                <Heart
                  className={`h-5 w-5 ${
                    isFav ? 'fill-[#D64545] text-[#D64545]' : 'text-[#111111]'
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share facility"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-md transition hover:scale-105"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {facility.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 backdrop-blur-xs">
              {facility.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    activeImage === idx ? 'w-6 bg-[#D2E34B]' : 'w-2 bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-[28px] border border-[#E0E0D8] bg-white p-6 card-shadow">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E6EDE3] px-3 py-1 text-xs font-semibold text-[#2F6B3D]">
                {facility.environment}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F1] px-3 py-1 text-xs font-semibold text-[#111111]">
                <Clock className="h-3.5 w-3.5" />
                {facility.openHours}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F1] px-3 py-1 text-xs font-semibold text-[#111111]">
                <Users className="h-3.5 w-3.5" />
                Capacity {facility.capacity} people
              </span>
            </div>

            <h1 className="mt-4 font-heading text-2xl font-semibold text-[#111111] sm:text-3xl">
              {facility.name}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-[#6B6F6A]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#C0603A]" />
                {facility.location}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#111111]">
                <Star className="h-4 w-4 fill-[#F2A93B] text-[#F2A93B]" />
                {facility.rating} ({facility.reviewCount} reviews)
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#6B6F6A]">{facility.description}</p>
          </div>

          <div className="rounded-[28px] border border-[#E0E0D8] bg-white p-6 card-shadow">
            <h2 className="font-heading text-lg font-semibold text-[#111111]">
              Supporting Amenities
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {displayedAmenities.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-[#111111]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E6EDE3] text-[#2F6B3D]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            {facility.amenities.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllAmenities((v) => !v)}
                className="mt-4 text-sm font-semibold text-[#2F6B3D] hover:underline"
              >
                {showAllAmenities
                  ? 'Show less'
                  : `Show all (${facility.amenities.length} amenities)`}
              </button>
            )}
          </div>

          <div className="rounded-[28px] border border-[#E0E0D8] bg-white p-6 card-shadow">
            <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-[#111111]">
              <ShieldAlert className="h-5 w-5 text-[#C0603A]" />
              Facility Rules
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#6B6F6A]">
              {facility.rules.map((rule) => (
                <li key={rule} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C0603A]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-[28px] border border-[#E0E0D8] bg-white p-6 card-shadow">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B6F6A]">
              Sport Type
            </span>
            <div className="mt-3 flex flex-wrap gap-2">
              {facility.sportTypes.map((sport) => {
                const active = selectedSport === sport;
                return (
                  <button
                    key={sport}
                    type="button"
                    onClick={() => setSelectedSport(sport)}
                    className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${
                      active
                        ? 'bg-[#2F6B3D] text-white'
                        : 'border border-[#E0E0D8] bg-[#F4F4F1] text-[#111111] hover:bg-[#E6EDE3]'
                    }`}
                  >
                    <SportIcon sport={sport} className="h-4 w-4" />
                    {sport}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl bg-[#F4F4F1] p-4">
              <p className="text-xs font-medium text-[#6B6F6A]">Campus Member Fee</p>
              <p className="mt-0.5 font-heading text-xl font-bold text-[#2F6B3D]">
                Free (Rp 0)
              </p>
              <p className="mt-1 text-xs text-[#6B6F6A]">
                Includes standard court access during operating hours.
              </p>
            </div>

            <button
              type="button"
              onClick={handleStartBooking}
              className="mt-5 inline-flex h-12 w-full items-center justify-between rounded-full bg-[#111111] pl-6 pr-2 text-sm font-semibold text-white transition hover:bg-[#262626]"
            >
              <span>Book Now</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D2E34B] text-[#111111]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-14 left-0 right-0 z-30 border-t border-[#E0E0D8] bg-white/95 p-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[#6B6F6A]">Campus Fee</p>
            <p className="font-heading text-base font-bold text-[#2F6B3D]">Free</p>
          </div>
          <button
            type="button"
            onClick={handleStartBooking}
            className="inline-flex h-12 flex-1 items-center justify-between rounded-full bg-[#111111] pl-5 pr-1.5 text-sm font-semibold text-white"
          >
            <span>Book Now</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D2E34B] text-[#111111]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
