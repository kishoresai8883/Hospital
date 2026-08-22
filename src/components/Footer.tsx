import React from 'react';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import EmergencyIcon from '@mui/icons-material/Emergency';
import { HOSPITAL_INFO, DEPARTMENTS } from '../data/hospitalData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenManageBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenManageBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-20 sm:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800/80">
          {/* Col 1: Brand & Credentials */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-700 to-cyan-600 flex items-center justify-center text-white shadow-md">
                <LocalHospitalIcon sx={{ fontSize: 24 }} />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white font-serif">
                  LAKSHMI <span className="text-teal-400">HOSPITAL</span>
                </span>
                <p className="text-[11px] text-teal-400 font-medium">
                  Multi-Speciality Healthcare Since 1988
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Lakshmi Hospital is a premier medical institution in Secunderabad providing
              round-the-clock emergency casualty, advanced ICU, modular OTs, and super-specialty consultations
              under one roof.
            </p>

            {/* Accreditations */}
            <div className="pt-2">
              <span className="text-[11px] uppercase font-bold text-slate-400 block mb-1.5">
                Quality & Accreditation
              </span>
              <div className="flex flex-wrap gap-1.5">
                {HOSPITAL_INFO.accreditations.map((acc, i) => (
                  <span key={i} className="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded">
                    {acc}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Clinical Specialties */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h3 className="text-sm font-bold text-white font-serif uppercase tracking-wider">
              Clinical Departments
            </h3>
            <ul className="space-y-2">
              {DEPARTMENTS.slice(0, 6).map((dept) => (
                <li key={dept.id}>
                  <button
                    onClick={() => scrollToSection('departments')}
                    className="hover:text-teal-400 transition cursor-pointer text-left text-slate-400 hover:underline"
                  >
                    {dept.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Patient Quick Links */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <h3 className="text-sm font-bold text-white font-serif uppercase tracking-wider">
              Patient Services
            </h3>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenBooking} className="hover:text-teal-400 transition cursor-pointer text-slate-400">
                  Book Doctor OPD
                </button>
              </li>
              <li>
                <button onClick={onOpenManageBooking} className="hover:text-teal-400 transition cursor-pointer text-slate-400">
                  Track / Reschedule OPD
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('packages')} className="hover:text-teal-400 transition cursor-pointer text-slate-400">
                  Health Checkup Packages
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('facilities')} className="hover:text-teal-400 transition cursor-pointer text-slate-400">
                  24/7 ICU & Dialysis
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('insurance')} className="hover:text-teal-400 transition cursor-pointer text-slate-400">
                  Cashless Insurance Desk
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('location')} className="hover:text-teal-400 transition cursor-pointer text-slate-400">
                  Map & Visiting Hours
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Helplines */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h3 className="text-sm font-bold text-white font-serif uppercase tracking-wider">
              Contact & Emergency
            </h3>

            <div className="space-y-2.5">
              <div className="flex items-start gap-2 text-rose-400">
                <EmergencyIcon sx={{ fontSize: 16 }} className="shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">24/7 Emergency Helpline:</span>
                  <a href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`} className="font-mono text-sm font-bold text-white hover:underline">
                    {HOSPITAL_INFO.emergencyPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2 text-slate-300">
                <PhoneInTalkIcon sx={{ fontSize: 16 }} className="text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block">General OPD Enquiries:</span>
                  <span>{HOSPITAL_INFO.receptionPhone}</span>
                </div>
              </div>

              <div className="flex items-start gap-2 text-slate-300">
                <LocationOnIcon sx={{ fontSize: 16 }} className="text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span>Plot 12-1-84, Near Anand Bagh X Road / Rukminipuri Junction, Malkajgiri, Secunderabad, TS 500047</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <EmailIcon sx={{ fontSize: 16 }} className="text-teal-400 shrink-0" />
                <span>{HOSPITAL_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 1988 - {new Date().getFullYear()} Lakshmi Hospital & Multi-Speciality Care. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="text-[11px]">Designed by Sathyam Tech Solutions</span>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center border border-slate-800 transition cursor-pointer"
              title="Scroll to top"
            >
              <KeyboardArrowUpIcon sx={{ fontSize: 20 }} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
