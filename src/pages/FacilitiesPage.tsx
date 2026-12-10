import React, { useState } from 'react';
import { Clock, Heart, MapPin, Search, Star, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPORT_CATEGORIES } from '../data/mockData';
import { SportIcon } from '../components/UI';

export const FacilitiesPage: React.FC = () => {
  const {
    facilities,
    favorites,
    toggleFavorite,
    sportFilter,
    setSportFilter,
    searchQuery,
    setSearchQuery,
    navigate,
  } = useApp();

  const [envFilter, setEnvFilter] = useState<'All' | 'Indoor' | 'Outdoor'>('All');

  const filtered = facilities.filter((f) => {
    if (!f.isActive) return false;
    const matchSport = sportFilter === 'All' || f.sportTypes.includes(sportFilter);
    const matchEnv = envFilter === 'All' || f.environment === envFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      f.name.toLowerCase().includes(q) ||
      f.location.toLowerCase().includes(q) ||
      f.sportTypes.some((s) => s.toLowerCase().includes(q));
    return matchSport && matchEnv && matchSearch;
  });

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pb-24 pt-6 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full bg-[#E6EDE3] px-3.5 py-1 text-xs font-semibold text-[#2F6B3D]">
            Campus Sports Facilities
          </span>
          <h1 className="mt-2 font-heading text-2xl font-semibold text-[#111111] sm:text-4xl">
            Select Your Court &amp; Arena
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6F6A]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search facility or location..."
              className="h-11 w-full rounded-full border border-[#E0E0D8] bg-white pl-10 pr-4 text-sm text-[#111111]"
            />
          </div>

          <div className="flex rounded-full border border-[#E0E0D8] bg-white p-1">
            {(['All', 'Indoor', 'Outdoor'] as const).map((env) => (
              <button
                key={env}
                type="button"
                onClick={() => setEnvFilter(env)}
                className={`h-9 rounded-full px-3.5 text-xs font-semibold transition ${
                  envFilter === env
                    ? 'bg-[#111111] text-white'
                    : 'text-[#6B6F6A] hover:text-[#111111]'
                }`}
              >
                {env}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="no-scrollbar mt-6 flex gap-2.5 overflow-x-auto pb-2">
        {SPORT_CATEGORIES.map((cat) => {
          const active = sportFilter === cat.name;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSportFilter(cat.name)}
              className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition ${
                active
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#E0E0D8] bg-white text-[#111111] hover:bg-[#E6EDE3]'
              }`}
            >
              <SportIcon sport={cat.name} className="h-4 w-4" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[28px] border border-dashed border-[#E0E0D8] bg-white p-12 text-center">
          <p className="font-heading text-lg font-semibold text-[#111111]">
            No matching facilities found
          </p>
          <p className="mt-1 text-sm text-[#6B6F6A]">
            Try adjusting your search query or sport category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSportFilter('All');
              setEnvFilter('All');
              setSearchQuery('');
            }}
            className="mt-5 inline-flex h-11 items-center rounded-full bg-[#111111] px-6 text-sm font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((facility) => {
            const isFav = favorites.includes(facility.id);
            return (
              <article
                key={facility.id}
                onClick={() => navigate('facility-detail', { facilityId: facility.id })}
                className="group cursor-pointer overflow-hidden rounded-[24px] border border-[#E0E0D8] bg-white p-3 card-shadow card-shadow-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
                  <img
                    src={facility.images[0]}
                    alt={facility.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(facility.id);
                    }}
                    className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-sm backdrop-blur-xs transition hover:scale-105"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isFav ? 'fill-[#D64545] text-[#D64545]' : 'text-[#111111]'
                      }`}
                    />
                  </button>

                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#111111] backdrop-blur-xs">
                    {facility.environment}
                  </span>

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                    <Clock className="h-3 w-3 text-[#D2E34B]" />
                    {facility.openHours}
                  </span>
                </div>

                <div className="px-1.5 pb-1 pt-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-heading text-lg font-semibold text-[#111111]">
                      {facility.name}
                    </h2>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F4F4F1] px-2.5 py-1 text-xs font-semibold text-[#111111]">
                      <Star className="h-3.5 w-3.5 fill-[#F2A93B] text-[#F2A93B]" />
                      {facility.rating}
                    </span>
                  </div>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6B6F6A]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{facility.location}</span>
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E0E0D8] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {facility.sportTypes.map((sport) => (
                        <span
                          key={sport}
                          className="rounded-full bg-[#E6EDE3] px-3 py-1 text-xs font-semibold text-[#2F6B3D]"
                        >
                          {sport}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B6F6A]">
                      <Users className="h-3.5 w-3.5" />
                      Max {facility.capacity} ppl
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
