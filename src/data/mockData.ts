import { Booking, Facility, SportType, User } from '../types';

// Strictly fictional demo accounts — zero personal NIM/email data
export const DEMO_USERS: User[] = [
  {
    id: 'usr-mhs-1',
    name: 'Nadia Kusuma',
    identifier: '2700000101',
    email: 'nadia.demo@campus-mail.example',
    role: 'student',
    department: 'Computer Science • BINUS @Malang',
  },
  {
    id: 'usr-dsn-1',
    name: 'Dr. Hendra Wijaya',
    identifier: 'DSN-0042',
    email: 'hendra.demo@campus-mail.example',
    role: 'lecturer',
    department: 'Faculty of Digital Design • BINUS @Malang',
  },
  {
    id: 'usr-adm-1',
    name: 'Raka Pratama (Admin)',
    identifier: 'ADM-001',
    email: 'admin.demo@campus-mail.example',
    role: 'admin',
    department: 'Sports Facility Management',
  },
];

export const TIME_SLOTS: string[] = [
  '06:00–08:00',
  '08:00–10:00',
  '10:00–12:00',
  '12:00–14:00',
  '14:00–16:00',
  '16:00–18:00',
  '18:00–20:00',
  '20:00–22:00',
];

export const PEOPLE_OPTIONS: number[] = [2, 4, 6, 8, 10, 12, 16, 20];

export const SPORT_CATEGORIES: { name: 'All' | SportType; label: string }[] = [
  { name: 'All', label: 'All' },
  { name: 'Futsal', label: 'Futsal' },
  { name: 'Basketball', label: 'Basketball' },
  { name: 'Badminton', label: 'Badminton' },
  { name: 'Volleyball', label: 'Volleyball' },
];

export const INITIAL_FACILITIES: Facility[] = [
  {
    id: 'fac-futsal-1',
    name: 'Araya Outdoor Futsal Arena',
    sportTypes: ['Futsal'],
    environment: 'Outdoor',
    location: 'East Sports Zone, BINUS @Malang Campus',
    capacity: 14,
    openHours: '06:00 – 22:00',
    rating: 4.9,
    reviewCount: 64,
    images: [
      'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'FIFA-Standard Synthetic Turf',
      'Evening LED Floodlights',
      'Lockers & Changing Room',
      'Spacious Parking Area',
      '24/7 CCTV Security',
      'Clean Restrooms & Showers',
      'Spectator Bleachers',
      'Bibs & Ball Lending',
    ],
    rules: [
      'Flat-sole or turf futsal shoes (IC/TF) are mandatory.',
      'No food or colored beverages allowed on the turf.',
      'Check in at least 15 minutes before your scheduled slot.',
    ],
    isActive: true,
    description:
      'Tournament-grade outdoor futsal pitch featuring cushioned synthetic turf, full safety netting, and bright LED floodlights for afternoon and evening matches.',
  },
  {
    id: 'fac-basket-1',
    name: 'Main Basketball Court',
    sportTypes: ['Basketball'],
    environment: 'Outdoor',
    location: 'Sports Plaza, BINUS @Malang Campus',
    capacity: 12,
    openHours: '06:00 – 21:00',
    rating: 4.8,
    reviewCount: 51,
    images: [
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'Anti-Slip Acrylic Surface',
      'Tempered Glass Backboards',
      'Digital Scoreboard',
      'Shaded Team Benches',
      'CCTV Security',
      'Water Refill Station',
    ],
    rules: [
      'Wear clean rubber-sole basketball shoes.',
      'Maximum of 12 active players on the court per session.',
      'Cancellations must be made at least 1 day (H-1) in advance.',
    ],
    isActive: true,
    description:
      'Full-size outdoor basketball court with high-grip acrylic flooring, competition-grade hoops, and spectator seating for club practices and friendly games.',
  },
  {
    id: 'fac-badminton-1',
    name: 'Indoor Badminton Hall',
    sportTypes: ['Badminton'],
    environment: 'Indoor',
    location: 'Multipurpose Building 2F, BINUS @Malang',
    capacity: 8,
    openHours: '07:00 – 21:00',
    rating: 4.9,
    reviewCount: 78,
    images: [
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'BWF-Grade Vinyl Mat',
      'Air-Conditioned Hall',
      'Anti-Glare Lighting',
      'Storage Lockers',
      'Restrooms & Changing Room',
      'Tournament Nets',
    ],
    rules: [
      'Non-marking rubber-sole indoor court shoes are required.',
      'No food allowed inside the indoor hall.',
      'Dispose of used shuttlecocks in the provided bins.',
    ],
    isActive: true,
    description:
      'Wind-free indoor hall equipped with 3 professional vinyl badminton courts and balanced anti-glare lighting for comfortable play at any hour.',
  },
  {
    id: 'fac-voli-1',
    name: 'Campus Volleyball Court',
    sportTypes: ['Volleyball'],
    environment: 'Outdoor',
    location: 'Central Sports Zone, BINUS @Malang',
    capacity: 12,
    openHours: '06:00 – 21:00',
    rating: 4.7,
    reviewCount: 35,
    images: [
      'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'Adjustable Competition Net',
      'High-Visibility Court Lines',
      'Nearby Changing Rooms',
      'Parking Access',
      'Evening Lighting',
    ],
    rules: [
      'Ensure net posts are securely locked before starting.',
      'Maximum 1 slot per regular booking session.',
    ],
    isActive: true,
    description:
      'Well-maintained outdoor volleyball court ideal for student club training, PE classes, and inter-department tournaments.',
  },
];

function formatDateOffset(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const TODAY_STR = formatDateOffset(0);

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-101',
    code: 'BSH-2026-4102',
    facilityId: 'fac-futsal-1',
    userId: 'usr-mhs-1',
    userName: 'Nadia Kusuma',
    userIdentifier: '2700000101',
    userRole: 'student',
    sportType: 'Futsal',
    date: formatDateOffset(1),
    timeSlot: '16:00–18:00',
    peopleCount: 10,
    status: 'Confirmed',
    createdAt: formatDateOffset(-1),
    notes: 'Department friendly sparring',
  },
  {
    id: 'bk-102',
    code: 'BSH-2026-4105',
    facilityId: 'fac-badminton-1',
    userId: 'usr-mhs-1',
    userName: 'Nadia Kusuma',
    userIdentifier: '2700000101',
    userRole: 'student',
    sportType: 'Badminton',
    date: formatDateOffset(0),
    timeSlot: '18:00–20:00',
    peopleCount: 4,
    status: 'Pending',
    createdAt: formatDateOffset(0),
  },
  {
    id: 'bk-103',
    code: 'BSH-2026-3988',
    facilityId: 'fac-basket-1',
    userId: 'usr-mhs-1',
    userName: 'Nadia Kusuma',
    userIdentifier: '2700000101',
    userRole: 'student',
    sportType: 'Basketball',
    date: formatDateOffset(-3),
    timeSlot: '16:00–18:00',
    peopleCount: 10,
    status: 'Completed',
    createdAt: formatDateOffset(-5),
  },
  {
    id: 'bk-104',
    code: 'BSH-2026-3940',
    facilityId: 'fac-voli-1',
    userId: 'usr-mhs-1',
    userName: 'Nadia Kusuma',
    userIdentifier: '2700000101',
    userRole: 'student',
    sportType: 'Volleyball',
    date: formatDateOffset(-2),
    timeSlot: '08:00–10:00',
    peopleCount: 8,
    status: 'Cancelled',
    createdAt: formatDateOffset(-4),
  },
  {
    id: 'bk-105',
    code: 'BSH-2026-4110',
    facilityId: 'fac-basket-1',
    userId: 'usr-dsn-1',
    userName: 'Dr. Hendra Wijaya',
    userIdentifier: 'DSN-0042',
    userRole: 'lecturer',
    sportType: 'Basketball',
    date: formatDateOffset(0),
    timeSlot: '10:00–12:00',
    peopleCount: 12,
    status: 'Confirmed',
    createdAt: formatDateOffset(-1),
    notes: 'Faculty sports activity',
  },
  {
    id: 'bk-107',
    code: 'BSH-2026-4118',
    facilityId: 'fac-futsal-1',
    userId: 'usr-other-2',
    userName: 'Malang Futsal Club',
    userIdentifier: '2700000315',
    userRole: 'student',
    sportType: 'Futsal',
    date: formatDateOffset(0),
    timeSlot: '20:00–22:00',
    peopleCount: 12,
    status: 'Confirmed',
    createdAt: formatDateOffset(-1),
  },
];
