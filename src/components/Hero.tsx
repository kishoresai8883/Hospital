import React, { useState } from 'react';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VideoCameraFrontIcon from '@mui/icons-material/VideoCameraFront';
import BiotechIcon from '@mui/icons-material/Biotech';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import VerifiedIcon from '@mui/icons-material/Verified';
import StarIcon from '@mui/icons-material/Star';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ShieldIcon from '@mui/icons-material/Shield';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import { DEPARTMENTS, DOCTORS, HEALTH_PACKAGES, HOSPITAL_INFO } from '../data/hospitalData';

interface HeroProps {
  onOpenBooking: (departmentId?: string, doctorId?: string, defaultDate?: string, consultationType?: 'In-Hospital OPD' | 'Video Consultation') => void;
  onOpenAmbulance: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenAmbulance }) => {
  const [activeTab, setActiveTab] = useState<'opd' | 'video' | 'package' | 'lab'>('opd');
  const [selectedDeptId, setSelectedDeptId] = useState('general-medicine');
  const [selectedDoctorId, setSelectedDoctorId] = useState(DOCTORS[0].id);
  const [selectedDate, setSelectedDate] = useState(() => {
    const tomorrow = new Date();
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedPackageId, setSelectedPackageId] = useState(HEALTH_PACKAGES[0].id);

  // Filter doctors based on selected department in the widget
  const filteredDoctors = DOCTORS.filter(doc => !selectedDeptId || doc.specialtyId === selectedDeptId);

  const handleDeptChange = (deptId: string) => {
    setSelectedDeptId(deptId);
    const firstDoc = DOCTORS.find(d => d.specialtyId === deptId);
    if (firstDoc) {
      setSelectedDoctorId(firstDoc.id);
    } else {
      setSelectedDoctorId('');
    }
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'package') {
      const pkg = HEALTH_PACKAGES.find(p => p.id === selectedPackageId);
      onOpenBooking('general-medicine', DOCTORS[0].id, selectedDate, 'In-Hospital OPD');
      return;
    }

    const consultMode = activeTab === 'video' ? 'Video Consultation' : 'In-Hospital OPD';
    onOpenBooking(selectedDeptId, selectedDoctorId || undefined, selectedDate, consultMode);
  };

  return (
    <section id="home" className="relative bg-gradient-to-b from-teal-50/70 via-slate-50 to-white pt-6 pb-16 lg:py-16 overflow-hidden">
      {/* Decorative subtle medical background elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Trust Pills & Accreditation Line */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 mb-6">

          <div className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200/80 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full">
            <StarIcon sx={{ fontSize: 16 }} className="text-amber-500" />
            <span>4.8/5 Rating (1,450+ Verified Google Reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Hospital Value Proposition & Highlights */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 font-serif leading-[1.15]">
              Advanced Healthcare, <br />
              <span className="text-teal-800 underline decoration-teal-300 decoration-wavy decoration-2">Compassionate Hearts.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Lakshmi Hospital is a trusted multi-speciality medical center in Malkajgiri & Secunderabad.
              Equipped with round-the-clock emergency casualty, level-III ICU, modular OTs, and 45+ expert physicians and surgeons.
            </p>

            {/* Quick Benefits Bullet Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-start gap-2 bg-white/90 p-2.5 rounded-lg border border-slate-200/70 shadow-2xs">
                <CheckCircleIcon sx={{ fontSize: 18 }} className="text-teal-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="block text-slate-900 font-semibold">Zero Wait Emergency</strong>
                  <span className="text-slate-500">24x7 Trauma & CCU</span>
                </div>
              </div>

              <div className="flex items-start gap-2 bg-white/90 p-2.5 rounded-lg border border-slate-200/70 shadow-2xs">
                <CheckCircleIcon sx={{ fontSize: 18 }} className="text-teal-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="block text-slate-900 font-semibold">Senior Specialists</strong>
                  <span className="text-slate-500">MD/DM/FRCS Doctors</span>
                </div>
              </div>

              <div className="flex items-start gap-2 bg-white/90 p-2.5 rounded-lg border border-slate-200/70 shadow-2xs">
                <CheckCircleIcon sx={{ fontSize: 18 }} className="text-teal-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="block text-slate-900 font-semibold">Instant OPD Token</strong>
                  <span className="text-slate-500">SMS & WhatsApp pass</span>
                </div>
              </div>
            </div>

            {/* Quick action buttons & Emergency phone link */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-3">
              <button
                onClick={() => onOpenBooking()}
                id="hero-primary-book-btn"
                className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarMonthIcon />
                <span>Book Appointment Online</span>
              </button>

              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
                id="hero-emergency-call-btn"
                className="bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-700 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition flex items-center justify-center gap-2"
              >
                <PhoneInTalkIcon className="text-rose-600 animate-bounce" />
                <span>Emergency: {HOSPITAL_INFO.emergencyPhone}</span>
              </a>
            </div>

            {/* Hospital Key Metric Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-slate-200/80">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-teal-800 font-serif">36+</div>
                <div className="text-xs text-slate-500 font-medium">Years Service</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif">250K+</div>
                <div className="text-xs text-slate-500 font-medium">Treated Patients</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif">45+</div>
                <div className="text-xs text-slate-500 font-medium">Super Specialists</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-serif">98.6%</div>
                <div className="text-xs text-slate-500 font-medium">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick Appointment Booking Engine Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden">
              {/* Card Header & Service Mode Tabs */}
              <div className="bg-slate-900 text-white p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <h3 className="font-bold text-xs sm:text-base tracking-tight leading-tight">
                      Instant OPD & Consultation Booking
                    </h3>
                  </div>
                  <span className="text-[10px] sm:text-[11px] bg-slate-800 text-teal-300 font-medium px-2 py-0.5 rounded border border-slate-700 shrink-0">
                    Live Slots
                  </span>
                </div>

                {/* Service Mode Selector Tabs */}
                <div className="grid grid-cols-3 gap-1 bg-slate-800/90 p-1 rounded-lg text-[10px] sm:text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('opd')}
                    className={`py-2 px-1 rounded flex items-center justify-center gap-1 transition cursor-pointer ${activeTab === 'opd'
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'text-slate-300 hover:text-white'
                      }`}
                    id="hero-tab-opd"
                  >
                    <LocalHospitalIcon sx={{ fontSize: 14 }} className="shrink-0" />
                    <span className="truncate">In-Hospital</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('video')}
                    className={`py-2 px-1 rounded flex items-center justify-center gap-1 transition cursor-pointer ${activeTab === 'video'
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'text-slate-300 hover:text-white'
                      }`}
                    id="hero-tab-video"
                  >
                    <VideoCameraFrontIcon sx={{ fontSize: 14 }} className="shrink-0" />
                    <span className="truncate">Video OPD</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('package')}
                    className={`py-2 px-1 rounded flex items-center justify-center gap-1 transition cursor-pointer ${activeTab === 'package'
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'text-slate-300 hover:text-white'
                      }`}
                    id="hero-tab-package"
                  >
                    <BiotechIcon sx={{ fontSize: 14 }} className="shrink-0" />
                    <span className="truncate">Checkups</span>
                  </button>
                </div>
              </div>

              {/* Card Body: Interactive Form Fields */}
              <form onSubmit={handleQuickSubmit} className="p-5 sm:p-6 space-y-4" id="hero-quick-booking-form">
                {activeTab !== 'package' ? (
                  <>
                    {/* Specialty / Department Select */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Select Medical Department
                      </label>
                      <select
                        value={selectedDeptId}
                        onChange={(e) => handleDeptChange(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition"
                        id="hero-select-dept"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept.id} value={dept.id}>
                            {dept.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Doctor Selector */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                        <span>Select Doctor & Specialist</span>
                        <span className="text-[11px] font-normal text-teal-700">
                          {filteredDoctors.length} Available
                        </span>
                      </label>
                      <select
                        value={selectedDoctorId}
                        onChange={(e) => setSelectedDoctorId(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition"
                        id="hero-select-doctor"
                      >
                        {filteredDoctors.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name} — {doc.qualification} (Fee: ₹{doc.consultationFee})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date Picker */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Preferred Consultation Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition"
                          id="hero-input-date"
                          required
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  /* Package Selection Mode */
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Choose Health Checkup Package
                      </label>
                      <div className="space-y-2">
                        {HEALTH_PACKAGES.map((pkg) => (
                          <label
                            key={pkg.id}
                            className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition ${selectedPackageId === pkg.id
                                ? 'border-teal-600 bg-teal-50/80 text-teal-900 ring-1 ring-teal-600'
                                : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                              }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <input
                                type="radio"
                                name="hero-pkg"
                                checked={selectedPackageId === pkg.id}
                                onChange={() => setSelectedPackageId(pkg.id)}
                                className="text-teal-700 focus:ring-teal-500"
                              />
                              <div>
                                <div className="text-xs font-bold">{pkg.title}</div>
                                <div className="text-[11px] text-slate-500">{pkg.testsCount} Lab Parameters</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-xs font-bold text-slate-900">₹{pkg.discountedPrice}</span>
                              <span className="text-[10px] text-slate-400 line-through block">₹{pkg.originalPrice}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Preferred Checkup Date
                      </label>
                      <input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition"
                        id="hero-input-pkg-date"
                        required
                      />
                    </div>
                  </>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  id="hero-quick-submit-btn"
                  className="w-full mt-2 bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base"
                >
                  <span>Continue to Time Slot & Patient Details</span>
                  <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </button>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <CheckCircleIcon sx={{ fontSize: 13 }} className="text-emerald-600" />
                    Instant Token Generation
                  </span>
                  <span>No Prepayment Required</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
