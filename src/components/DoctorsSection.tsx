import React, { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LanguageIcon from '@mui/icons-material/Language';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import VideoCameraFrontIcon from '@mui/icons-material/VideoCameraFront';
import FilterListIcon from '@mui/icons-material/FilterList';
import { DOCTORS, DEPARTMENTS } from '../data/hospitalData';
import { Doctor } from '../types/hospital';

interface DoctorsSectionProps {
  onBookDoctor: (doctorId: string, selectedSlot?: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onBookDoctor }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'today' | 'tomorrow'>('all');

  // Filter logic
  const filteredDoctors = DOCTORS.filter((doc) => {
    // Search query matching doctor name or qualification or specialty
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.qualification.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialtyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.about.toLowerCase().includes(searchQuery.toLowerCase());

    // Specialty filter
    const matchesSpecialty = selectedSpecialty === 'all' || doc.specialtyId === selectedSpecialty;

    // Availability filter
    let matchesAvailability = true;
    if (availabilityFilter === 'today') {
      matchesAvailability = doc.nextAvailable.toLowerCase().includes('today');
    } else if (availabilityFilter === 'tomorrow') {
      matchesAvailability = doc.nextAvailable.toLowerCase().includes('tomorrow');
    }

    return matchesSearch && matchesSpecialty && matchesAvailability;
  });

  return (
    <section id="doctors" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-teal-800 bg-teal-100/80 px-3 py-1 rounded-full">
            Senior Medical Faculty
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 font-serif mt-3">
            Consult Our Specialist Doctors
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Meet our esteemed team of MD, DM, and MS physicians and surgeons dedicated to providing 
            accurate diagnosis, ethical treatments, and gentle bedside care.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 mb-8 space-y-4 shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <SearchIcon sx={{ fontSize: 20 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by doctor name, qualification, or condition (e.g. Heart, Knee, Sugar, Delivery)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                id="doctor-search-input"
              />
            </div>

            {/* Specialty Dropdown (mobile/compact) */}
            <div className="md:col-span-3">
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:ring-2 focus:ring-teal-700"
                id="doctor-specialty-filter"
              >
                <option value="all">All Specialties ({DOCTORS.length} Doctors)</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Availability filter */}
            <div className="md:col-span-3 flex rounded-xl bg-slate-200/80 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setAvailabilityFilter('all')}
                className={`flex-1 py-2 text-center rounded-lg transition ${
                  availabilityFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Slots
              </button>
              <button
                type="button"
                onClick={() => setAvailabilityFilter('today')}
                className={`flex-1 py-2 text-center rounded-lg transition ${
                  availabilityFilter === 'today' ? 'bg-teal-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Available Today
              </button>
            </div>
          </div>

          {/* Quick Specialty Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
            <span className="text-slate-400 font-bold uppercase text-[10px] shrink-0 mr-1 flex items-center gap-1">
              <FilterListIcon sx={{ fontSize: 14 }} />
              Quick Filter:
            </span>
            <button
              onClick={() => setSelectedSpecialty('all')}
              className={`px-3 py-1 rounded-full whitespace-nowrap transition cursor-pointer ${
                selectedSpecialty === 'all'
                  ? 'bg-teal-800 text-white font-bold'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Specialties
            </button>
            {DEPARTMENTS.slice(0, 6).map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedSpecialty(d.id)}
                className={`px-3 py-1 rounded-full whitespace-nowrap transition cursor-pointer ${
                  selectedSpecialty === d.id
                    ? 'bg-teal-800 text-white font-bold'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {d.name.split('&')[0].trim()}
              </button>
            ))}
          </div>
        </div>

        {/* Doctor Cards Grid */}
        {filteredDoctors.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-sm text-slate-600">No doctors found matching your search filter.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSpecialty('all');
                setAvailabilityFilter('all');
              }}
              className="mt-3 text-xs font-bold text-teal-800 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                id={`doctor-card-${doc.id}`}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Top Doctor Profile Info */}
                  <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 mb-4">
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <div className="relative shrink-0">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 sm:w-22 sm:h-22 rounded-2xl object-cover border-2 border-teal-100 shadow-xs"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-emerald-600 text-white rounded-full p-0.5" title="Verified Consultant">
                          <VerifiedUserIcon sx={{ fontSize: 14 }} />
                        </div>
                      </div>

                      <div className="sm:hidden flex-1 min-w-0">
                        <h3 className="text-base font-bold text-slate-900 font-serif leading-tight">
                          {doc.name}
                        </h3>
                        <p className="text-xs font-bold text-teal-800">{doc.specialtyName}</p>
                        <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold px-2 py-0.5 rounded-full w-fit mt-1">
                          <StarIcon sx={{ fontSize: 13 }} className="text-amber-500" />
                          <span>{doc.rating}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({doc.reviewCount})</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 w-full">
                      <div className="hidden sm:flex items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 font-serif leading-tight">
                          {doc.name}
                        </h3>
                        <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full shrink-0">
                          <StarIcon sx={{ fontSize: 14 }} className="text-amber-500" />
                          <span>{doc.rating}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({doc.reviewCount})</span>
                        </div>
                      </div>

                      <p className="hidden sm:block text-xs font-bold text-teal-800 mt-0.5">{doc.specialtyName}</p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{doc.qualification}</p>

                      <div className="flex items-center gap-2 sm:gap-3 text-xs text-slate-600 mt-1.5 flex-wrap">
                        <span className="font-semibold text-slate-800">{doc.experience}+ Yrs Exp</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <LanguageIcon sx={{ fontSize: 13 }} className="text-slate-400" />
                          <span className="truncate">{doc.languages.join(', ')}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Doctor Bio Snippet */}
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
                    {doc.about}
                  </p>

                  {/* OPD Timings & Room Info */}
                  <div className="bg-slate-50 rounded-xl p-3 mb-4 space-y-1.5 text-xs text-slate-700">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <AccessTimeIcon sx={{ fontSize: 14 }} className="text-teal-700" />
                        <span>OPD Schedule:</span>
                      </span>
                      <span className="font-semibold text-slate-800">{doc.opdTimings}</span>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-200/60 pt-1">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <LocationOnIcon sx={{ fontSize: 14 }} className="text-teal-700" />
                        <span>Room Location:</span>
                      </span>
                      <span className="font-medium text-slate-800">{doc.roomNo}</span>
                    </div>
                  </div>

                  {/* Available Time Slots Chips (Interactive 1-click slot picker!) */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-bold text-slate-700">Today & Tomorrow Slots:</span>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        Next: {doc.nextAvailable}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {doc.availableSlots.slice(0, 4).map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => onBookDoctor(doc.id, slot)}
                          className="text-xs font-semibold py-1.5 px-2.5 rounded-lg bg-slate-100 hover:bg-teal-700 hover:text-white text-slate-800 border border-slate-200/80 transition cursor-pointer shadow-2xs"
                          title={`Click to book slot at ${slot}`}
                        >
                          {slot}
                        </button>
                      ))}
                      {doc.availableSlots.length > 4 && (
                        <span className="text-[11px] text-slate-400 self-center pl-1">
                          +{doc.availableSlots.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Fee & Primary Booking CTA */}
                <div className="pt-3 border-t border-slate-100 flex flex-row items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">OPD Fee</span>
                    <span className="text-base font-extrabold text-slate-900">₹{doc.consultationFee}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookDoctor(doc.id)}
                    className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs px-3.5 sm:px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
                    id={`book-doctor-btn-${doc.id}`}
                  >
                    <CalendarMonthIcon sx={{ fontSize: 16 }} />
                    <span>Book Appointment</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
