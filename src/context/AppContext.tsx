import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Booking,
  BookingDraft,
  BookingStatus,
  Facility,
  PageRoute,
  SportType,
  User,
} from '../types';
import {
  DEMO_USERS,
  INITIAL_BOOKINGS,
  INITIAL_FACILITIES,
  TODAY_STR,
} from '../data/mockData';

interface ToastState {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface NavigateOptions {
  facilityId?: string;
  bookingId?: string;
  sportFilter?: 'All' | SportType;
  searchQuery?: string;
}

interface AppContextValue {
  currentUser: User | null;
  route: PageRoute;
  selectedFacilityId: string;
  selectedBookingId: string;
  sportFilter: 'All' | SportType;
  searchQuery: string;
  facilities: Facility[];
  bookings: Booking[];
  favorites: string[];
  bookingDraft: BookingDraft | null;
  toast: ToastState | null;
  navigate: (nextRoute: PageRoute, options?: NavigateOptions) => void;
  setSportFilter: (sport: 'All' | SportType) => void;
  setSearchQuery: (q: string) => void;
  setBookingDraft: (draft: BookingDraft | null) => void;
  loginWithCredentials: (identifier: string, password: string) => { ok: boolean; error?: string };
  loginAsDemo: (userId: string) => void;
  logout: () => void;
  toggleFavorite: (facilityId: string) => void;
  isSlotTaken: (facilityId: string, date: string, timeSlot: string) => boolean;
  createBooking: (draft: BookingDraft, notes?: string) => Booking | null;
  cancelBooking: (bookingId: string) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  addFacility: (facility: Omit<Facility, 'id' | 'rating' | 'reviewCount'>) => void;
  toggleFacilityActive: (facilityId: string) => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  dismissToast: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  user: 'bsh_user_v2',
  facilities: 'bsh_facilities_v2',
  bookings: 'bsh_bookings_v2',
  favorites: 'bsh_favorites_v2',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    loadFromStorage<User | null>(STORAGE_KEYS.user, null)
  );
  const [facilities, setFacilities] = useState<Facility[]>(() =>
    loadFromStorage<Facility[]>(STORAGE_KEYS.facilities, INITIAL_FACILITIES)
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    loadFromStorage<Booking[]>(STORAGE_KEYS.bookings, INITIAL_BOOKINGS)
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.favorites, ['fac-futsal-1', 'fac-badminton-1'])
  );

  const [route, setRoute] = useState<PageRoute>('landing');
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>(INITIAL_FACILITIES[0].id);
  const [selectedBookingId, setSelectedBookingId] = useState<string>(INITIAL_BOOKINGS[0].id);
  const [sportFilter, setSportFilter] = useState<'All' | SportType>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);
  const [pendingFacilityAfterLogin, setPendingFacilityAfterLogin] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.facilities, JSON.stringify(facilities));
  }, [facilities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3200);
  };

  const dismissToast = () => setToast(null);

  const navigate = (nextRoute: PageRoute, options?: NavigateOptions) => {
    if (options?.facilityId) setSelectedFacilityId(options.facilityId);
    if (options?.bookingId) setSelectedBookingId(options.bookingId);
    if (options?.sportFilter !== undefined) setSportFilter(options.sportFilter);
    if (options?.searchQuery !== undefined) setSearchQuery(options.searchQuery);

    const protectedUserRoutes: PageRoute[] = [
      'dashboard',
      'book-slot',
      'book-confirm',
      'book-success',
      'my-bookings',
      'booking-detail',
      'profile',
    ];
    const adminRoutes: PageRoute[] = [
      'admin-dashboard',
      'admin-facilities',
      'admin-reservations',
      'admin-reports',
    ];

    if (protectedUserRoutes.includes(nextRoute) && !currentUser) {
      if (nextRoute === 'book-slot' && options?.facilityId) {
        setPendingFacilityAfterLogin(options.facilityId);
      }
      showToast('Please sign in first to continue booking.', 'info');
      setRoute('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (adminRoutes.includes(nextRoute) && (!currentUser || currentUser.role !== 'admin')) {
      showToast('This page is restricted to Facility Administrators.', 'error');
      setRoute(currentUser ? 'dashboard' : 'login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeLogin = (user: User) => {
    setCurrentUser(user);
    showToast(`Welcome back, ${user.name}!`, 'success');
    if (user.role === 'admin') {
      setPendingFacilityAfterLogin(null);
      setRoute('admin-dashboard');
    } else if (pendingFacilityAfterLogin) {
      const targetId = pendingFacilityAfterLogin;
      setPendingFacilityAfterLogin(null);
      setSelectedFacilityId(targetId);
      setRoute('book-slot');
    } else {
      setRoute('dashboard');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loginWithCredentials = (identifier: string, password: string) => {
    const cleanId = identifier.trim();
    if (!cleanId) {
      return { ok: false, error: 'Campus ID or demo email is required.' };
    }
    if (password.trim().length < 4) {
      return { ok: false, error: 'Password must be at least 4 characters.' };
    }

    const matchedDemo = DEMO_USERS.find(
      (u) =>
        u.identifier.toLowerCase() === cleanId.toLowerCase() ||
        u.email.toLowerCase() === cleanId.toLowerCase()
    );

    if (matchedDemo) {
      completeLogin(matchedDemo);
      return { ok: true };
    }

    const isAdminKeyword = cleanId.toLowerCase().includes('admin');
    const isLecturerKeyword =
      cleanId.toLowerCase().includes('lecturer') ||
      cleanId.toLowerCase().includes('dosen') ||
      cleanId.toUpperCase().startsWith('D');

    const guestUser: User = {
      id: `usr-${Date.now()}`,
      name: cleanId.includes('@') ? cleanId.split('@')[0] : `User ${cleanId}`,
      identifier: cleanId,
      email: cleanId.includes('@') ? cleanId : `${cleanId.toLowerCase()}@campus-mail.example`,
      role: isAdminKeyword ? 'admin' : isLecturerKeyword ? 'lecturer' : 'student',
      department: 'Campus Member • BINUS @Malang',
    };

    completeLogin(guestUser);
    return { ok: true };
  };

  const loginAsDemo = (userId: string) => {
    const found = DEMO_USERS.find((u) => u.id === userId);
    if (found) completeLogin(found);
  };

  const logout = () => {
    setCurrentUser(null);
    setBookingDraft(null);
    setPendingFacilityAfterLogin(null);
    setRoute('landing');
    showToast('You have signed out.', 'info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavorite = (facilityId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(facilityId);
      const next = exists ? prev.filter((id) => id !== facilityId) : [...prev, facilityId];
      showToast(
        exists ? 'Removed from favorites.' : 'Added to favorite facilities.',
        'info'
      );
      return next;
    });
  };

  const isSlotTaken = (facilityId: string, date: string, timeSlot: string) => {
    return bookings.some(
      (b) =>
        b.facilityId === facilityId &&
        b.date === date &&
        b.timeSlot === timeSlot &&
        b.status !== 'Cancelled'
    );
  };

  const createBooking = (draft: BookingDraft, notes?: string): Booking | null => {
    if (!currentUser) return null;
    if (isSlotTaken(draft.facilityId, draft.date, draft.timeSlot)) {
      showToast('This time slot was just booked. Please choose another slot.', 'error');
      return null;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      code: `BSH-2026-${randomCode}`,
      facilityId: draft.facilityId,
      userId: currentUser.id,
      userName: currentUser.name,
      userIdentifier: currentUser.identifier,
      userRole: currentUser.role,
      sportType: draft.sportType,
      date: draft.date,
      timeSlot: draft.timeSlot,
      peopleCount: draft.peopleCount,
      status: 'Confirmed',
      createdAt: TODAY_STR,
      notes: notes?.trim() || undefined,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setSelectedBookingId(newBooking.id);
    setBookingDraft(null);
    showToast('Facility booking confirmed!', 'success');
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Cancelled' } : b))
    );
    showToast('Reservation cancelled. The time slot is now available again.', 'info');
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status } : b)));
    showToast(`Reservation status updated to ${status}.`, 'success');
  };

  const addFacility = (facilityData: Omit<Facility, 'id' | 'rating' | 'reviewCount'>) => {
    const created: Facility = {
      ...facilityData,
      id: `fac-${Date.now()}`,
      rating: 4.8,
      reviewCount: 1,
    };
    setFacilities((prev) => [created, ...prev]);
    showToast(`Facility "${created.name}" added successfully.`, 'success');
  };

  const toggleFacilityActive = (facilityId: string) => {
    setFacilities((prev) =>
      prev.map((f) => (f.id === facilityId ? { ...f, isActive: !f.isActive } : f))
    );
    showToast('Facility availability status updated.', 'info');
  };

  const resetDemoData = () => {
    setFacilities(INITIAL_FACILITIES);
    setBookings(INITIAL_BOOKINGS);
    setFavorites(['fac-futsal-1', 'fac-badminton-1']);
    showToast('Demo data has been reset to defaults.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        route,
        selectedFacilityId,
        selectedBookingId,
        sportFilter,
        searchQuery,
        facilities,
        bookings,
        favorites,
        bookingDraft,
        toast,
        navigate,
        setSportFilter,
        setSearchQuery,
        setBookingDraft,
        loginWithCredentials,
        loginAsDemo,
        logout,
        toggleFavorite,
        isSlotTaken,
        createBooking,
        cancelBooking,
        updateBookingStatus,
        addFacility,
        toggleFacilityActive,
        showToast,
        dismissToast,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
