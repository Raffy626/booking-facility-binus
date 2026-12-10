import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Feather,
  Flame,
  Home,
  LayoutGrid,
  Menu,
  Search,
  ShieldCheck,
  Trophy,
  User as UserIcon,
  Volleyball,
  X,
  XCircle,
} from 'lucide-react';
import { BookingStatus, SportType } from '../types';
import { useApp } from '../context/AppContext';

export const BrandLogo: React.FC<{ dark?: boolean; onClick?: () => void }> = ({
  dark = false,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-2.5 text-left transition-opacity hover:opacity-85 ${
      dark ? 'text-white' : 'text-[#111111]'
    }`}
  >
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-full ${
        dark ? 'bg-[#D2E34B] text-[#111111]' : 'bg-[#111111] text-[#D2E34B]'
      }`}
    >
      <Trophy className="h-4 w-4" strokeWidth={2} />
    </span>
    <span className="flex flex-col leading-none">
      <span className="font-heading text-sm font-bold tracking-tight sm:text-base">
        BINUS Sports Hub
      </span>
      <span
        className={`text-[10px] font-medium ${
          dark ? 'text-white/65' : 'text-[#6B6F6A]'
        }`}
      >
        BINUS @Malang
      </span>
    </span>
  </button>
);

export const SportIcon: React.FC<{ sport: 'All' | SportType; className?: string }> = ({
  sport,
  className = 'h-5 w-5',
}) => {
  switch (sport) {
    case 'Futsal':
      return <Flame className={className} strokeWidth={1.75} />;
    case 'Basketball':
      return <Trophy className={className} strokeWidth={1.75} />;
    case 'Badminton':
      return <Feather className={className} strokeWidth={1.75} />;
    case 'Volleyball':
      return <Volleyball className={className} strokeWidth={1.75} />;
    default:
      return <LayoutGrid className={className} strokeWidth={1.75} />;
  }
};

export const StatusBadge: React.FC<{ status: BookingStatus }> = ({ status }) => {
  const styles: Record<BookingStatus, { bg: string; icon: React.ReactNode }> = {
    Confirmed: {
      bg: 'bg-[#2E9E5B]/12 text-[#1E7541] border-[#2E9E5B]/25',
      icon: <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />,
    },
    Pending: {
      bg: 'bg-[#F2A93B]/15 text-[#9A6208] border-[#F2A93B]/35',
      icon: <Clock className="h-3.5 w-3.5" strokeWidth={2} />,
    },
    Cancelled: {
      bg: 'bg-[#D64545]/12 text-[#B12B2B] border-[#D64545]/25',
      icon: <XCircle className="h-3.5 w-3.5" strokeWidth={2} />,
    },
    Completed: {
      bg: 'bg-[#6B6F6A]/12 text-[#4A4D49] border-[#6B6F6A]/25',
      icon: <Check className="h-3.5 w-3.5" strokeWidth={2} />,
    },
  };

  const current = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${current.bg}`}
    >
      {current.icon}
      {status}
    </span>
  );
};

export const QrCodeSvg: React.FC<{ code: string }> = ({ code }) => {
  const size = 9;
  const cells: boolean[] = [];
  let seed = 0;
  for (let i = 0; i < code.length; i++) {
    seed = (seed * 31 + code.charCodeAt(i)) % 997;
  }
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
      if (isCorner) {
        const inBorder =
          r === 0 ||
          r === 2 ||
          r === size - 1 ||
          r === size - 3 ||
          c === 0 ||
          c === 2 ||
          c === size - 1 ||
          c === size - 3;
        const isCenter =
          (r === 1 && c === 1) ||
          (r === 1 && c === size - 2) ||
          (r === size - 2 && c === 1);
        cells.push(inBorder || isCenter);
      } else {
        const val = ((seed + r * 17 + c * 29 + r * c) % 5) < 2;
        cells.push(val);
      }
    }
  }

  return (
    <div className="inline-flex flex-col items-center rounded-2xl border border-[#E0E0D8] bg-white p-3">
      <svg
        width="112"
        height="112"
        viewBox={`0 0 ${size} ${size}`}
        className="rounded-lg"
        aria-label={`QR code for ${code}`}
      >
        <rect width={size} height={size} fill="#FFFFFF" />
        {cells.map((filled, idx) => {
          if (!filled) return null;
          const r = Math.floor(idx / size);
          const c = idx % size;
          return <rect key={idx} x={c} y={r} width="0.88" height="0.88" rx="0.15" fill="#111111" />;
        })}
      </svg>
      <span className="mt-2 font-mono text-xs font-semibold tracking-wider text-[#111111]">
        {code}
      </span>
    </div>
  );
};

export const ConfirmModal: React.FC<{
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}> = ({
  open,
  title,
  description,
  confirmLabel = 'Yes, Continue',
  cancelLabel = 'Back',
  danger = true,
  onConfirm,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="confirm-modal-title" className="font-heading text-xl font-bold text-[#111111]">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0E0D8] text-[#6B6F6A] transition hover:bg-[#F4F4F1] hover:text-[#111111]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#6B6F6A]">{description}</p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-full border border-[#111111] px-5 text-sm font-semibold text-[#111111] transition hover:bg-[#F4F4F1]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`h-11 rounded-full px-5 text-sm font-semibold text-white transition ${
              danger
                ? 'bg-[#D64545] hover:bg-[#B83535]'
                : 'bg-[#111111] hover:bg-[#2A2A2A]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ToastBanner: React.FC = () => {
  const { toast, dismissToast } = useApp();
  if (!toast) return null;

  const badgeColors = {
    success: 'bg-[#2E9E5B] text-white',
    error: 'bg-[#D64545] text-white',
    info: 'bg-[#111111] text-[#D2E34B]',
  };

  return (
    <div className="fixed right-4 top-4 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-[#E0E0D8] bg-white p-3.5 shadow-xl">
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${badgeColors[toast.type]}`}
      >
        {toast.type === 'error' ? (
          <XCircle className="h-4 w-4" />
        ) : (
          <CheckCircle2 className="h-4 w-4" />
        )}
      </span>
      <p className="text-sm font-medium text-[#111111]">{toast.message}</p>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="ml-1 rounded-full p-1 text-[#6B6F6A] hover:bg-[#F4F4F1] hover:text-[#111111]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export const Navbar: React.FC = () => {
  const { currentUser, route, navigate, searchQuery, setSearchQuery } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('facilities', { searchQuery });
    setMobileMenuOpen(false);
  };

  const navItems: {
    label: string;
    target: 'landing' | 'facilities' | 'dashboard' | 'my-bookings' | 'admin-dashboard';
  }[] = currentUser
    ? currentUser.role === 'admin'
      ? [
          { label: 'Home', target: 'landing' },
          { label: 'Facilities', target: 'facilities' },
          { label: 'Admin Panel', target: 'admin-dashboard' },
        ]
      : [
          { label: 'Dashboard', target: 'dashboard' },
          { label: 'Facilities', target: 'facilities' },
          { label: 'My Bookings', target: 'my-bookings' },
        ]
    : [
        { label: 'Home', target: 'landing' },
        { label: 'Facilities', target: 'facilities' },
      ];

  return (
    <header className="no-print sticky top-3 z-40 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div className="relative flex items-center justify-between rounded-full border border-[#E0E0D8] bg-white/95 px-3 py-2 shadow-sm backdrop-blur-md">
        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = route === item.target;
            return (
              <button
                key={item.target}
                type="button"
                onClick={() => navigate(item.target)}
                className={`h-10 rounded-full px-4 text-sm font-medium transition ${
                  active
                    ? 'border border-[#111111]/15 bg-[#E6EDE3] font-semibold text-[#111111]'
                    : 'text-[#6B6F6A] hover:bg-[#E6EDE3]/60 hover:text-[#111111]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {!currentUser && (
            <a
              href="#how-to-book"
              onClick={(e) => {
                if (route !== 'landing') {
                  e.preventDefault();
                  navigate('landing');
                }
              }}
              className="flex h-10 items-center rounded-full px-4 text-sm font-medium text-[#6B6F6A] transition hover:bg-[#E6EDE3]/60 hover:text-[#111111]"
            >
              How to Book
            </a>
          )}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E0E0D8] bg-[#F4F4F1] text-[#111111]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
          <div className="rounded-full bg-white px-3 py-1 lg:border lg:border-[#E0E0D8] lg:px-5 lg:py-2 lg:shadow-xs">
            <BrandLogo
              onClick={() =>
                navigate(
                  currentUser
                    ? currentUser.role === 'admin'
                      ? 'admin-dashboard'
                      : 'dashboard'
                    : 'landing'
                )
              }
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <form onSubmit={handleQuickSearch} className="hidden items-center md:flex">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6F6A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courts..."
                aria-label="Search sports facilities"
                className="h-10 w-44 rounded-full border border-[#E0E0D8] bg-[#F4F4F1] pl-9 pr-4 text-sm text-[#111111] placeholder:text-[#6B6F6A] transition-all focus:w-56 focus:border-[#111111] focus:bg-white"
              />
            </div>
          </form>

          {currentUser ? (
            <button
              type="button"
              onClick={() =>
                navigate(currentUser.role === 'admin' ? 'admin-dashboard' : 'profile')
              }
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#111111] pl-4 pr-1.5 text-sm font-semibold text-white transition hover:bg-[#262626]"
            >
              <span className="max-w-[110px] truncate">{currentUser.name.split(' ')[0]}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D2E34B] text-[#111111]">
                {currentUser.role === 'admin' ? (
                  <ShieldCheck className="h-4 w-4" />
                ) : (
                  <UserIcon className="h-4 w-4" />
                )}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('login')}
              className="inline-flex h-11 items-center gap-2.5 rounded-full bg-[#111111] pl-4 pr-1.5 text-sm font-semibold text-white transition hover:bg-[#262626]"
            >
              <span>Book Now</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111111]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mt-2 rounded-3xl border border-[#E0E0D8] bg-white p-4 shadow-xl lg:hidden">
          <form onSubmit={handleQuickSearch} className="mb-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6F6A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search futsal, basketball, badminton..."
                className="h-11 w-full rounded-full border border-[#E0E0D8] bg-[#F4F4F1] pl-10 pr-4 text-sm"
              />
            </div>
          </form>
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => {
                  navigate(item.target);
                  setMobileMenuOpen(false);
                }}
                className={`flex h-11 items-center rounded-2xl px-4 text-left text-sm font-semibold ${
                  route === item.target
                    ? 'bg-[#E6EDE3] text-[#111111]'
                    : 'text-[#6B6F6A] hover:bg-[#F4F4F1]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export const BottomNav: React.FC = () => {
  const { currentUser, route, navigate } = useApp();
  if (!currentUser || currentUser.role === 'admin') return null;

  const tabs: {
    label: string;
    target: 'dashboard' | 'facilities' | 'my-bookings' | 'profile';
    icon: React.ReactNode;
  }[] = [
    { label: 'Home', target: 'dashboard', icon: <Home className="h-5 w-5" /> },
    { label: 'Facilities', target: 'facilities', icon: <LayoutGrid className="h-5 w-5" /> },
    { label: 'Bookings', target: 'my-bookings', icon: <CalendarDays className="h-5 w-5" /> },
    { label: 'Profile', target: 'profile', icon: <UserIcon className="h-5 w-5" /> },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="no-print fixed bottom-0 left-0 right-0 z-40 border-t border-[#E0E0D8] bg-white/95 px-2 pb-safe backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1 py-1.5">
        {tabs.map((tab) => {
          const active = route === tab.target;
          return (
            <button
              key={tab.target}
              type="button"
              onClick={() => navigate(tab.target)}
              className="relative flex flex-col items-center justify-center gap-1 rounded-2xl py-1.5 text-xs font-semibold transition"
            >
              {active && (
                <span className="absolute top-0 h-1 w-8 rounded-full bg-[#D2E34B]" />
              )}
              <span className={active ? 'text-[#111111]' : 'text-[#6B6F6A]'}>{tab.icon}</span>
              <span className={active ? 'text-[#111111]' : 'text-[#6B6F6A]'}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
