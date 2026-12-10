export type UserRole = 'student' | 'lecturer' | 'admin';

export interface User {
  id: string;
  name: string;
  identifier: string; // Fictional Student or Staff ID
  email: string; // Fictional demo email
  role: UserRole;
  department: string;
}

export type SportType = 'Futsal' | 'Basketball' | 'Badminton' | 'Volleyball';

export interface Facility {
  id: string;
  name: string;
  sportTypes: SportType[];
  environment: 'Indoor' | 'Outdoor';
  location: string;
  capacity: number;
  openHours: string;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  rules: string[];
  isActive: boolean;
  description: string;
}

export type BookingStatus = 'Confirmed' | 'Pending' | 'Cancelled' | 'Completed';

export interface Booking {
  id: string;
  code: string;
  facilityId: string;
  userId: string;
  userName: string;
  userIdentifier: string;
  userRole: UserRole;
  sportType: SportType;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "16:00–18:00"
  peopleCount: number;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

export interface BookingDraft {
  facilityId: string;
  sportType: SportType;
  date: string;
  timeSlot: string;
  peopleCount: number;
}

export type PageRoute =
  | 'landing'
  | 'login'
  | 'dashboard'
  | 'facilities'
  | 'facility-detail'
  | 'book-slot'
  | 'book-confirm'
  | 'book-success'
  | 'my-bookings'
  | 'booking-detail'
  | 'profile'
  | 'admin-dashboard'
  | 'admin-facilities'
  | 'admin-reservations'
  | 'admin-reports';
