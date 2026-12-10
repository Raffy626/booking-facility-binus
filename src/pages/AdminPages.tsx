import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Plus,
  Printer,
  ToggleLeft,
  ToggleRight,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TODAY_STR } from '../data/mockData';
import { AdminLayout } from '../components/AdminLayout';
import { StatusBadge } from '../components/UI';
import { BookingStatus, SportType } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const { bookings, facilities, navigate } = useApp();

  const todayBookings = bookings.filter((b) => b.date === TODAY_STR);
  const confirmedCount = bookings.filter((b) => b.status === 'Confirmed').length;
  const cancelledCount = bookings.filter((b) => b.status === 'Cancelled').length;
  const activeFacilities = facilities.filter((f) => f.isActive).length;

  const facilityStats = facilities.map((f) => {
    const count = bookings.filter(
      (b) => b.facilityId === f.id && b.status !== 'Cancelled'
    ).length;
    return { name: f.name, count };
  });
  const maxCount = Math.max(1, ...facilityStats.map((s) => s.count));

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#111111] sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#6B6F6A]">
            Operational overview of BINUS @Malang sports facilities.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Today's Bookings",
              value: todayBookings.length,
              accent: 'bg-[#111111] text-[#D2E34B]',
            },
            {
              label: 'Confirmed Total',
              value: confirmedCount,
              accent: 'bg-[#2F6B3D] text-white',
            },
            {
              label: 'Cancellations',
              value: cancelledCount,
              accent: 'bg-[#C0603A] text-white',
            },
            {
              label: 'Active Facilities',
              value: `${activeFacilities}/${facilities.length}`,
              accent: 'bg-white text-[#111111] border border-[#E0E0D8]',
            },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-[24px] p-5 card-shadow ${stat.accent}`}>
              <p className="text-xs font-medium opacity-80">{stat.label}</p>
              <p className="mt-2 font-heading text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[28px] border border-[#E0E0D8] bg-white p-6 card-shadow">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-[#111111]">
              Bookings per Facility
            </h2>
            <button
              type="button"
              onClick={() => navigate('admin-reports')}
              className="text-xs font-semibold text-[#2F6B3D] hover:underline"
            >
              Open Daily Reports →
            </button>
          </div>

          <div className="mt-5 space-y-3.5">
            {facilityStats.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-xs font-semibold text-[#111111]">
                  <span>{item.name}</span>
                  <span>{item.count} bookings</span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#F4F4F1]">
                  <div
                    className="h-full rounded-full bg-[#2F6B3D] transition-all duration-300"
                    style={{ width: `${Math.round((item.count / maxCount) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-[#E0E0D8] bg-white p-6 card-shadow">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-[#111111]">
              Recent Reservations
            </h2>
            <button
              type="button"
              onClick={() => navigate('admin-reservations')}
              className="text-xs font-semibold text-[#2F6B3D] hover:underline"
            >
              View All →
            </button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E0E0D8] text-xs text-[#6B6F6A]">
                  <th className="pb-3 font-semibold">Code</th>
                  <th className="pb-3 font-semibold">Member</th>
                  <th className="pb-3 font-semibold">Facility</th>
                  <th className="pb-3 font-semibold">Schedule</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0D8]">
                {bookings.slice(0, 5).map((b) => {
                  const fac = facilities.find((f) => f.id === b.facilityId);
                  return (
                    <tr key={b.id}>
                      <td className="py-3 font-mono text-xs font-semibold">{b.code}</td>
                      <td className="py-3">
                        <p className="font-medium text-[#111111]">{b.userName}</p>
                        <p className="text-xs text-[#6B6F6A]">{b.userIdentifier}</p>
                      </td>
                      <td className="py-3 text-[#111111]">{fac?.name}</td>
                      <td className="py-3 text-xs text-[#6B6F6A]">
                        {b.date} • {b.timeSlot}
                      </td>
                      <td className="py-3">
                        <StatusBadge status={b.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export const AdminFacilitiesPage: React.FC = () => {
  const { facilities, addFacility, toggleFacilityActive } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [sport, setSport] = useState<SportType>('Futsal');
  const [environment, setEnvironment] = useState<'Indoor' | 'Outdoor'>('Outdoor');
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState(10);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim()) return;
    addFacility({
      name: name.trim(),
      sportTypes: [sport],
      environment,
      location: location.trim(),
      capacity,
      openHours: '07:00 – 21:00',
      images: [
        'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=1200&q=80',
      ],
      amenities: ['Storage Lockers', 'CCTV Security', 'Parking Area'],
      rules: ['Follow standard campus sportswear guidelines.'],
      isActive: true,
      description: 'BINUS @Malang campus sports facility.',
    });
    setName('');
    setLocation('');
    setShowAddForm(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#111111]">
              Manage Facilities
            </h1>
            <p className="mt-1 text-sm text-[#6B6F6A]">
              Add new courts or temporarily disable facilities for maintenance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex h-11 items-center gap-2 self-start rounded-full bg-[#111111] px-5 text-sm font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            Add Facility
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAdd}
            className="grid gap-4 rounded-[28px] border border-[#E0E0D8] bg-white p-6 card-shadow sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <h2 className="font-heading text-base font-bold text-[#111111]">
                New Facility Form
              </h2>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111111]">
                Facility Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Indoor Basketball Court B"
                className="h-11 w-full rounded-[14px] border border-[#E0E0D8] px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111111]">Location</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Sports Building 1F"
                className="h-11 w-full rounded-[14px] border border-[#E0E0D8] px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#111111]">
                Sport Type
              </label>
              <select
                value={sport}
                onChange={(e) => setSport(e.target.value as SportType)}
                className="h-11 w-full rounded-[14px] border border-[#E0E0D8] bg-white px-3.5 text-sm"
              >
                {(['Futsal', 'Basketball', 'Badminton', 'Volleyball'] as SportType[]).map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  )
                )}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111111]">Area</label>
                <select
                  value={environment}
                  onChange={(e) => setEnvironment(e.target.value as 'Indoor' | 'Outdoor')}
                  className="h-11 w-full rounded-[14px] border border-[#E0E0D8] bg-white px-3 text-sm"
                >
                  <option value="Outdoor">Outdoor</option>
                  <option value="Indoor">Indoor</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111111]">
                  Capacity
                </label>
                <input
                  type="number"
                  min={2}
                  max={50}
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  className="h-11 w-full rounded-[14px] border border-[#E0E0D8] px-3 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 sm:col-span-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="h-10 rounded-full border border-[#E0E0D8] px-4 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 rounded-full bg-[#2F6B3D] px-5 text-xs font-semibold text-white"
              >
                Save Facility
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {facilities.map((fac) => (
            <div
              key={fac.id}
              className="flex items-center justify-between gap-4 rounded-[24px] border border-[#E0E0D8] bg-white p-4 card-shadow"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={fac.images[0]}
                  alt={fac.name}
                  className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                />
                <div>
                  <h2 className="font-heading text-sm font-bold text-[#111111]">{fac.name}</h2>
                  <p className="text-xs text-[#6B6F6A]">
                    {fac.environment} • Max {fac.capacity} ppl
                  </p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      fac.isActive
                        ? 'bg-[#2E9E5B]/15 text-[#1E7541]'
                        : 'bg-[#D64545]/15 text-[#B12B2B]'
                    }`}
                  >
                    {fac.isActive ? 'Active' : 'Inactive / Maintenance'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleFacilityActive(fac.id)}
                aria-label={`Toggle status for ${fac.name}`}
                className="text-[#111111] transition hover:opacity-75"
              >
                {fac.isActive ? (
                  <ToggleRight className="h-8 w-8 text-[#2E9E5B]" />
                ) : (
                  <ToggleLeft className="h-8 w-8 text-[#6B6F6A]" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export const AdminReservationsPage: React.FC = () => {
  const { bookings, facilities, updateBookingStatus } = useApp();
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');

  const filtered = bookings.filter(
    (b) => statusFilter === 'All' || b.status === statusFilter
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#111111]">Reservations</h1>
            <p className="mt-1 text-sm text-[#6B6F6A]">
              Verify, approve, or complete user check-ins.
            </p>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | BookingStatus)}
            aria-label="Filter reservation status"
            className="h-11 rounded-full border border-[#E0E0D8] bg-white px-4 text-sm font-semibold text-[#111111]"
          >
            <option value="All">All Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className="overflow-x-auto rounded-[28px] border border-[#E0E0D8] bg-white p-5 card-shadow">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E0E0D8] text-xs text-[#6B6F6A]">
                <th className="pb-3 font-semibold">Code</th>
                <th className="pb-3 font-semibold">Member</th>
                <th className="pb-3 font-semibold">Facility</th>
                <th className="pb-3 font-semibold">Date &amp; Time</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E0D8]">
              {filtered.map((b) => {
                const fac = facilities.find((f) => f.id === b.facilityId);
                return (
                  <tr key={b.id}>
                    <td className="py-3.5 font-mono text-xs font-semibold">{b.code}</td>
                    <td className="py-3.5">
                      <p className="font-semibold text-[#111111]">{b.userName}</p>
                      <p className="text-xs capitalize text-[#6B6F6A]">
                        {b.userRole} • {b.userIdentifier}
                      </p>
                    </td>
                    <td className="py-3.5 text-[#111111]">{fac?.name}</td>
                    <td className="py-3.5 text-xs text-[#6B6F6A]">
                      {b.date} • {b.timeSlot}
                    </td>
                    <td className="py-3.5">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-1.5">
                        {b.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, 'Confirmed')}
                            title="Approve"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2E9E5B]/15 text-[#2E9E5B] hover:bg-[#2E9E5B] hover:text-white"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        )}
                        {b.status === 'Confirmed' && (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, 'Completed')}
                            className="rounded-full bg-[#E6EDE3] px-3 py-1 text-xs font-semibold text-[#2F6B3D] hover:bg-[#2F6B3D] hover:text-white"
                          >
                            Check-in
                          </button>
                        )}
                        {(b.status === 'Pending' || b.status === 'Confirmed') && (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, 'Cancelled')}
                            title="Cancel"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D64545]/15 text-[#D64545] hover:bg-[#D64545] hover:text-white"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export const AdminReportsPage: React.FC = () => {
  const { bookings, facilities } = useApp();
  const [reportDate, setReportDate] = useState<string>(TODAY_STR);

  const dayBookings = bookings.filter((b) => b.date === reportDate);
  const confirmed = dayBookings.filter(
    (b) => b.status === 'Confirmed' || b.status === 'Completed'
  ).length;
  const cancelled = dayBookings.filter((b) => b.status === 'Cancelled').length;

  const handleDownloadCsv = () => {
    const header = ['Code', 'Date', 'Slot', 'Facility', 'Member', 'Role', 'Players', 'Status'];
    const rows = dayBookings.map((b) => {
      const fac = facilities.find((f) => f.id === b.facilityId);
      return [
        b.code,
        b.date,
        b.timeSlot,
        fac?.name ?? '-',
        b.userName,
        b.userRole,
        String(b.peopleCount),
        b.status,
      ].join(',');
    });
    const csvContent = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daily-reservation-report-${reportDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#111111]">
              Daily Reservation Report
            </h1>
            <p className="mt-1 text-sm text-[#6B6F6A]">
              Daily facility usage summary with CSV export or PDF print.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <input
              type="date"
              value={reportDate}
              onChange={(e) => setReportDate(e.target.value)}
              aria-label="Select report date"
              className="h-11 rounded-full border border-[#E0E0D8] bg-white px-4 text-sm font-semibold text-[#111111]"
            />
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#111111] px-4 text-xs font-semibold text-white"
            >
              <Download className="h-4 w-4 text-[#D2E34B]" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#111111] bg-white px-4 text-xs font-semibold text-[#111111]"
            >
              <Printer className="h-4 w-4" />
              Print / PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-[24px] border border-[#E0E0D8] bg-white p-5 card-shadow">
            <p className="text-xs text-[#6B6F6A]">Total Reservations ({reportDate})</p>
            <p className="mt-2 font-heading text-3xl font-bold text-[#111111]">
              {dayBookings.length}
            </p>
          </div>
          <div className="rounded-[24px] border border-[#E0E0D8] bg-white p-5 card-shadow">
            <p className="text-xs text-[#6B6F6A]">Active / Completed</p>
            <p className="mt-2 font-heading text-3xl font-bold text-[#2E9E5B]">{confirmed}</p>
          </div>
          <div className="rounded-[24px] border border-[#E0E0D8] bg-white p-5 card-shadow">
            <p className="text-xs text-[#6B6F6A]">Cancelled</p>
            <p className="mt-2 font-heading text-3xl font-bold text-[#D64545]">{cancelled}</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-[28px] border border-[#E0E0D8] bg-white p-5 card-shadow">
          {dayBookings.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#6B6F6A]">
              No reservations recorded for {reportDate}.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E0E0D8] text-xs text-[#6B6F6A]">
                  <th className="pb-3 font-semibold">Code</th>
                  <th className="pb-3 font-semibold">Time Slot</th>
                  <th className="pb-3 font-semibold">Facility</th>
                  <th className="pb-3 font-semibold">Member</th>
                  <th className="pb-3 font-semibold">Players</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0D8]">
                {dayBookings.map((b) => {
                  const fac = facilities.find((f) => f.id === b.facilityId);
                  return (
                    <tr key={b.id}>
                      <td className="py-3 font-mono text-xs font-semibold">{b.code}</td>
                      <td className="py-3 text-xs font-semibold">{b.timeSlot}</td>
                      <td className="py-3">{fac?.name}</td>
                      <td className="py-3">{b.userName}</td>
                      <td className="py-3">{b.peopleCount}</td>
                      <td className="py-3">
                        <StatusBadge status={b.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};
