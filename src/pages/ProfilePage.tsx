import React from 'react';
import { Heart, LogOut, RotateCcw, ShieldCheck, User as UserIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProfilePage: React.FC = () => {
  const {
    currentUser,
    bookings,
    facilities,
    favorites,
    logout,
    navigate,
    resetDemoData,
  } = useApp();

  if (!currentUser) return null;

  const myBookings = bookings.filter((b) => b.userId === currentUser.id);
  const favFacilities = facilities.filter((f) => favorites.includes(f.id));

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-24 pt-6 sm:px-6">
      <div className="rounded-[32px] border border-[#E0E0D8] bg-white p-6 card-shadow sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#111111] text-[#D2E34B]">
              {currentUser.role === 'admin' ? (
                <ShieldCheck className="h-7 w-7" />
              ) : (
                <UserIcon className="h-7 w-7" />
              )}
            </span>
            <div>
              <span className="inline-block rounded-full bg-[#E6EDE3] px-3 py-0.5 text-xs font-semibold capitalize text-[#2F6B3D]">
                {currentUser.role}
              </span>
              <h1 className="mt-1 font-heading text-xl font-bold text-[#111111]">
                {currentUser.name}
              </h1>
              <p className="text-xs text-[#6B6F6A]">
                ID: {currentUser.identifier} • {currentUser.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D64545] px-4 text-sm font-semibold text-[#D64545] transition hover:bg-[#D64545] hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-[#F4F4F1] p-4 text-center">
            <p className="font-heading text-2xl font-bold text-[#111111]">{myBookings.length}</p>
            <p className="text-xs text-[#6B6F6A]">Total Bookings</p>
          </div>
          <div className="rounded-2xl bg-[#F4F4F1] p-4 text-center">
            <p className="font-heading text-2xl font-bold text-[#2E9E5B]">
              {myBookings.filter((b) => b.status === 'Confirmed').length}
            </p>
            <p className="text-xs text-[#6B6F6A]">Active</p>
          </div>
          <div className="rounded-2xl bg-[#F4F4F1] p-4 text-center">
            <p className="font-heading text-2xl font-bold text-[#C0603A]">
              {favFacilities.length}
            </p>
            <p className="text-xs text-[#6B6F6A]">Favorites</p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="flex items-center gap-2 font-heading text-base font-bold text-[#111111]">
            <Heart className="h-4 w-4 text-[#D64545]" />
            Favorite Facilities
          </h2>
          {favFacilities.length === 0 ? (
            <p className="mt-2 text-xs text-[#6B6F6A]">No favorite facilities yet.</p>
          ) : (
            <div className="mt-3 space-y-2">
              {favFacilities.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => navigate('facility-detail', { facilityId: f.id })}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#E0E0D8] p-3 text-left transition hover:bg-[#F4F4F1]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">{f.name}</p>
                    <p className="text-xs text-[#6B6F6A]">{f.openHours}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#2F6B3D]">View →</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 border-t border-[#E0E0D8] pt-5">
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E0E0D8] px-4 text-xs font-semibold text-[#6B6F6A] hover:border-[#111111] hover:text-[#111111]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
        </div>
      </div>
    </div>
  );
};
