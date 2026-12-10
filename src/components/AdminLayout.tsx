import React from 'react';
import {
  Building2,
  CalendarCheck,
  FileBarChart2,
  LayoutDashboard,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageRoute } from '../types';
import { BrandLogo } from './UI';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate, logout, currentUser } = useApp();

  const items: { label: string; target: PageRoute; icon: React.ReactNode }[] = [
    {
      label: 'Dashboard',
      target: 'admin-dashboard',
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      label: 'Manage Facilities',
      target: 'admin-facilities',
      icon: <Building2 className="h-4 w-4" />,
    },
    {
      label: 'Reservations',
      target: 'admin-reservations',
      icon: <CalendarCheck className="h-4 w-4" />,
    },
    {
      label: 'Daily Reports',
      target: 'admin-reports',
      icon: <FileBarChart2 className="h-4 w-4" />,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-4 pb-16 pt-6 sm:px-6 lg:flex-row lg:px-8">
      <aside className="no-print w-full shrink-0 rounded-[28px] bg-[#111111] p-5 text-white card-shadow lg:w-64 lg:self-start">
        <div className="flex items-center justify-between lg:block">
          <BrandLogo dark onClick={() => navigate('admin-dashboard')} />
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3 text-xs font-semibold text-white lg:hidden"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>

        <p className="mt-4 hidden text-xs text-white/60 lg:block">
          Signed in as {currentUser?.name}
        </p>

        <nav
          aria-label="Admin Navigation"
          className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
        >
          {items.map((item) => {
            const active = route === item.target;
            return (
              <button
                key={item.target}
                type="button"
                onClick={() => navigate(item.target)}
                className={`flex h-11 shrink-0 items-center gap-3 rounded-full px-4 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#D2E34B] text-[#111111]'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-8 hidden border-t border-white/15 pt-4 lg:block">
          <button
            type="button"
            onClick={logout}
            className="flex h-11 w-full items-center gap-3 rounded-full px-4 text-sm font-semibold text-white/80 transition hover:bg-[#D64545]/20 hover:text-[#FF8A8A]"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out Admin</span>
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
};
