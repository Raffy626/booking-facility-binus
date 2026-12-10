import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { BottomNav, Navbar, ToastBanner } from './components/UI';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { FacilityDetailPage } from './pages/FacilityDetailPage';
import { BookSlotPage } from './pages/BookSlotPage';
import { BookConfirmPage } from './pages/BookConfirmPage';
import { BookSuccessPage } from './pages/BookSuccessPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { BookingDetailPage } from './pages/BookingDetailPage';
import { ProfilePage } from './pages/ProfilePage';
import {
  AdminDashboardPage,
  AdminFacilitiesPage,
  AdminReportsPage,
  AdminReservationsPage,
} from './pages/AdminPages';

const AppRouter: React.FC = () => {
  const { route } = useApp();

  const renderPage = () => {
    switch (route) {
      case 'landing':
        return <LandingPage />;
      case 'login':
        return <LoginPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'facilities':
        return <FacilitiesPage />;
      case 'facility-detail':
        return <FacilityDetailPage />;
      case 'book-slot':
        return <BookSlotPage />;
      case 'book-confirm':
        return <BookConfirmPage />;
      case 'book-success':
        return <BookSuccessPage />;
      case 'my-bookings':
        return <MyBookingsPage />;
      case 'booking-detail':
        return <BookingDetailPage />;
      case 'profile':
        return <ProfilePage />;
      case 'admin-dashboard':
        return <AdminDashboardPage />;
      case 'admin-facilities':
        return <AdminFacilitiesPage />;
      case 'admin-reservations':
        return <AdminReservationsPage />;
      case 'admin-reports':
        return <AdminReportsPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111111]">
      <ToastBanner />
      <Navbar />
      <main>{renderPage()}</main>
      <BottomNav />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}

export default App;
