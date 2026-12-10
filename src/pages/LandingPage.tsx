import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  Clock,
  MapPin,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/UI';

export const LandingPage: React.FC = () => {
  const { facilities, navigate, currentUser } = useApp();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const activeFacilities = facilities.filter((f) => f.isActive);

  const scrollCarousel = (dir: 'prev' | 'next') => {
    const nextIdx =
      dir === 'next'
        ? Math.min(activeSlide + 1, activeFacilities.length - 1)
        : Math.max(activeSlide - 1, 0);
    setActiveSlide(nextIdx);
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.firstElementChild?.clientWidth ?? 320;
      carouselRef.current.scrollBy({
        left: dir === 'next' ? cardWidth + 16 : -(cardWidth + 16),
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-4 sm:px-6 lg:px-8">
      {/* Hero Section (Rallyo Club inspired) */}
      <section className="relative overflow-hidden rounded-[32px] bg-[#111111] card-shadow">
        <div className="relative min-h-[70vh] w-full sm:min-h-[540px]">
          <img
            src="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=85"
            alt="Campus sports court at BINUS @Malang"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />

          <div className="relative z-10 flex min-h-[70vh] flex-col justify-end p-6 sm:min-h-[540px] sm:p-10 lg:p-14">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                BINUS @Malang • Campus Sports Booking
              </span>

              <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-[62px]">
                Refresh, Play, and{' '}
                <span className="inline-block rounded-xl bg-[#2F6B3D] px-3 py-0.5 text-white">
                  Book
                </span>{' '}
                Your Campus Court
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Reserve futsal, basketball, badminton, and volleyball courts at BINUS @Malang in
                real time. Zero double-bookings, transparent schedules, and instant QR check-in.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate(currentUser ? 'facilities' : 'login')}
                  className="inline-flex h-12 items-center gap-3 rounded-full bg-white pl-5 pr-1.5 text-sm font-semibold text-[#111111] shadow-lg transition hover:bg-[#F4F4F1]"
                >
                  <span>{currentUser ? 'Browse Facilities' : 'Book Now'}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('facilities')}
                  className="inline-flex h-12 items-center rounded-full border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  Explore Courts
                </button>
              </div>
            </div>

            <div className="mt-6 hidden rounded-2xl bg-white/95 p-4 text-[#111111] shadow-xl backdrop-blur-md lg:absolute lg:bottom-10 lg:right-10 lg:mt-0 lg:block lg:w-64">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6B6F6A]">
                  Operating Hours
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#2E9E5B]" />
              </div>
              <p className="mt-1 font-heading text-lg font-bold">06:00 – 22:00 WIB</p>
              <p className="mt-1 text-xs text-[#6B6F6A]">
                Free access for all active BINUS @Malang students and lecturers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Carousel Section */}
      <section className="mt-12 sm:mt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full border border-[#E0E0D8] bg-white px-3.5 py-1 text-xs font-semibold text-[#6B6F6A]">
              Campus Facilities
            </span>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-[#111111] sm:text-4xl">
              Discover Excellence in{' '}
              <span className="inline-block rounded-lg bg-[#2F6B3D] px-2.5 py-0.5 text-white">
                Courts
              </span>{' '}
              &amp; Fields
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel('prev')}
              aria-label="Scroll facilities left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E0E0D8] bg-white text-[#111111] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('next')}
              aria-label="Scroll facilities right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111111] bg-[#111111] text-white transition hover:bg-[#2A2A2A]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {activeFacilities.map((facility) => (
            <div
              key={facility.id}
              onClick={() => navigate('facility-detail', { facilityId: facility.id })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate('facility-detail', { facilityId: facility.id });
                }
              }}
              className="group relative h-[320px] w-[280px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[28px] bg-white p-2.5 card-shadow card-shadow-hover sm:w-[300px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                <img
                  src={facility.images[0]}
                  alt={facility.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#111111] backdrop-blur-sm">
                  {facility.environment}
                </span>

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-medium text-[#D2E34B]">
                      {facility.sportTypes.join(' • ')}
                    </span>
                    <h3 className="font-heading text-base font-semibold leading-snug text-white">
                      {facility.name}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white transition group-hover:bg-[#D2E34B] group-hover:text-[#111111]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step How to Book */}
      <section id="how-to-book" className="mt-16 scroll-mt-24">
        <div className="rounded-[32px] border border-[#E0E0D8] bg-white p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#E6EDE3] px-3.5 py-1 text-xs font-semibold text-[#2F6B3D]">
                Quick Booking Flow
              </span>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-[#111111] sm:text-3xl">
                Reserve a Court in 3 Simple Steps
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate(currentUser ? 'facilities' : 'login')}
              className="inline-flex h-11 items-center gap-2.5 self-start rounded-full bg-[#111111] pl-5 pr-1.5 text-sm font-semibold text-white transition hover:bg-[#2A2A2A]"
            >
              <span>Start Booking</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111111]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: <MapPin className="h-5 w-5" />,
                title: 'Choose a Facility',
                desc: 'Browse and filter futsal, basketball, badminton, or volleyball courts based on your needs.',
              },
              {
                step: '02',
                icon: <CalendarCheck2 className="h-5 w-5" />,
                title: 'Check Real-Time Slots',
                desc: 'Pick an available date, time slot, and player count without worrying about schedule conflicts.',
              },
              {
                step: '03',
                icon: <QrCode className="h-5 w-5" />,
                title: 'Confirm & QR Check-in',
                desc: 'Receive an instant booking code and QR pass for quick verification with court staff.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#E0E0D8] bg-[#F4F4F1] p-6 transition hover:bg-[#E6EDE3]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111111] text-[#D2E34B]">
                    {item.icon}
                  </span>
                  <span className="font-heading text-2xl font-bold text-[#6B6F6A]/45">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B6F6A]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terracotta & Forest Green Info Cards */}
      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="relative overflow-hidden rounded-[32px] bg-[#C0603A] p-7 text-white card-shadow sm:p-9">
          <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold backdrop-blur-xs">
            Booking Rules
          </span>
          <h3 className="mt-4 font-heading text-2xl font-semibold sm:text-3xl">
            Zero Double-Booking &amp; Transparent
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90">
            Each time slot can only be reserved by one group. Bookings can be made up to 7 days in
            advance, and cancellations reopen the slot immediately for other students.
          </p>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-white/85">
              <Clock className="h-4 w-4" />
              <span>Max 1 slot per session • Check-in 15 min prior</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('facilities')}
              aria-label="View facility list"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#111111] transition hover:scale-105"
            >
              <ArrowUpRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[32px] bg-[#2F6B3D] p-7 text-white card-shadow sm:p-9">
          <span className="inline-block rounded-full bg-[#D2E34B] px-3.5 py-1 text-xs font-semibold text-[#111111]">
            For Campus &amp; Admins
          </span>
          <h3 className="mt-4 font-heading text-2xl font-semibold sm:text-3xl">
            Integrated Daily Reservation Reports
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90">
            Beyond seamless reservations for students and lecturers, facility managers can monitor
            daily occupancy, approve requests, and export daily reports.
          </p>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-white/85">
              <ShieldCheck className="h-4 w-4" />
              <span>Student, Lecturer &amp; Admin Access</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('login')}
              aria-label="Sign in to system"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#111111] transition hover:scale-105"
            >
              <ArrowUpRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E0E0D8] pt-8 sm:flex-row sm:items-center">
        <BrandLogo onClick={() => navigate('landing')} />
        <p className="text-xs text-[#6B6F6A]">
          BINUS Sports Hub — BINUS @Malang Campus Sports Facility Booking System (Interactive
          Client-Side Prototype).
        </p>
      </footer>
    </div>
  );
};
