import React, { useState } from 'react';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import SearchIcon from '@mui/icons-material/Search';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import EmergencyIcon from '@mui/icons-material/Emergency';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { HOSPITAL_INFO } from '../data/hospitalData';

interface HeaderProps {
  onOpenBooking: (doctorSpecialty?: string, doctorId?: string) => void;
  onOpenManageBooking: () => void;
  onOpenAmbulance: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenManageBooking,
  onOpenAmbulance
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header id="site-header" className="sticky top-0 z-40 w-full bg-white shadow-sm transition-all">
      {/* Top Emergency & Info Notification Bar */}
      <div className="bg-slate-900 text-slate-100 text-[11px] sm:text-xs py-2 px-3 sm:px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Emergency Helplines */}
          <div className="flex items-center gap-2 sm:gap-6 flex-wrap">
            <div className="flex items-center gap-1 font-medium text-rose-400 bg-rose-950/80 border border-rose-800/80 px-2 py-0.5 rounded-full animate-pulse text-[11px] sm:text-xs">
              <EmergencyIcon sx={{ fontSize: 14 }} className="text-rose-400 shrink-0" />
              <span>24x7 Emergency:</span>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
                className="font-bold text-white hover:underline ml-0.5"
                id="header-emergency-call"
              >
                {HOSPITAL_INFO.emergencyPhone}
              </a>
            </div>

            <button
              onClick={onOpenAmbulance}
              id="header-ambulance-btn"
              className="hidden md:flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors font-medium cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
              <span>Ambulance Dispatch: {HOSPITAL_INFO.ambulanceHelpline}</span>
            </button>

            <div className="hidden lg:flex items-center gap-1 text-slate-300 text-xs">
              <LocationOnIcon sx={{ fontSize: 15 }} className="text-teal-400" />
              <span>Rukminipuri - Safilguda Rd, Malkajgiri, Secunderabad</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Brand Navigation */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
        {/* Brand Logo & Tagline */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
          className="flex items-center gap-2.5 sm:gap-3 group text-left cursor-pointer shrink-0"
          id="brand-logo-link"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-tr from-teal-700 to-cyan-600 flex items-center justify-center text-white shadow-md shadow-teal-700/20 group-hover:scale-105 transition-transform shrink-0">
            <LocalHospitalIcon sx={{ fontSize: 26 }} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 font-serif leading-none">
                LAKSHMI <span className="text-teal-700">HOSPITAL</span>
              </span>
              <span className="hidden md:inline-flex text-[10px] uppercase font-bold tracking-wider bg-teal-50 text-teal-800 border border-teal-200 px-1.5 py-0.5 rounded">
                NABH Ready
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium tracking-wide">
              Multi-Speciality & Emergency Care
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-700">
          <button
            onClick={() => scrollToSection('departments')}
            className="hover:text-teal-700 transition cursor-pointer py-1"
            id="nav-link-specialties"
          >
            Specialties
          </button>
          <button
            onClick={() => scrollToSection('doctors')}
            className="hover:text-teal-700 transition cursor-pointer py-1"
            id="nav-link-doctors"
          >
            Our Doctors
          </button>
          <button
            onClick={() => scrollToSection('facilities')}
            className="hover:text-teal-700 transition cursor-pointer py-1"
            id="nav-link-facilities"
          >
            ICU & Facilities
          </button>
          <button
            onClick={() => scrollToSection('insurance')}
            className="hover:text-teal-700 transition cursor-pointer py-1"
            id="nav-link-insurance"
          >
            Cashless TPA
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Primary Book Appointment CTA (Hidden on mobile < sm to avoid clutter; sticky mobile bar provides instant access) */}
          <button
            onClick={() => onOpenBooking()}
            id="header-book-appointment-btn"
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white font-semibold px-4 py-2.5 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer text-xs sm:text-sm whitespace-nowrap"
          >
            <CalendarMonthIcon sx={{ fontSize: 18 }} />
            <span>Book Appointment</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle-btn"
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white shadow-xl px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100">
            <a
              href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
              className="flex items-center justify-center gap-1.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold py-2.5 rounded-lg text-center"
              id="mobile-emergency-call"
            >
              <PhoneInTalkIcon sx={{ fontSize: 16 }} />
              <span>Call Emergency</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAmbulance();
              }}
              className="flex items-center justify-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold py-2.5 rounded-lg text-center"
              id="mobile-ambulance-call"
            >
              <EmergencyIcon sx={{ fontSize: 16 }} />
              <span>Book Ambulance</span>
            </button>
          </div>

          <div className="flex flex-col space-y-2 text-sm font-medium text-slate-800">
            <button
              onClick={() => scrollToSection('departments')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 flex items-center justify-between"
              id="mobile-nav-departments"
            >
              <span>Clinical Specialties & OPD</span>
              <span className="text-xs text-teal-600 bg-teal-50 px-2 py-0.5 rounded">9 Depts</span>
            </button>
            <button
              onClick={() => scrollToSection('doctors')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 flex items-center justify-between"
              id="mobile-nav-doctors"
            >
              <span>Specialist Doctors & Timings</span>
              <span className="text-xs text-slate-500">Available Slots</span>
            </button>
            <button
              onClick={() => scrollToSection('packages')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 flex items-center justify-between"
              id="mobile-nav-packages"
            >
              <span>Health Checkup Packages</span>
              <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">Up to 54% Off</span>
            </button>
            <button
              onClick={() => scrollToSection('facilities')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700"
              id="mobile-nav-facilities"
            >
              24/7 ICU, OT & Diagnostics
            </button>
            <button
              onClick={() => scrollToSection('insurance')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700"
              id="mobile-nav-insurance"
            >
              Cashless Insurance & Aarogyasri
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700"
              id="mobile-nav-location"
            >
              Hospital Directions & MMTS Access
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenManageBooking();
              }}
              className="w-full py-2.5 text-center text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200"
              id="mobile-lookup-booking-btn"
            >
              Look Up / Reschedule Existing Appointment
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 text-center text-sm font-bold text-white bg-teal-700 rounded-lg shadow hover:bg-teal-800"
              id="mobile-book-appointment-btn"
            >
              Book Doctor Consultation Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
