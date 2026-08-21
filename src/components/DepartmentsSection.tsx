import React, { useState } from 'react';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import PregnantWomanIcon from '@mui/icons-material/PregnantWoman';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import PsychologyIcon from '@mui/icons-material/Psychology';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import BiotechIcon from '@mui/icons-material/Biotech';
import AirIcon from '@mui/icons-material/Air';
import MedicationIcon from '@mui/icons-material/Medication';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import EmergencyIcon from '@mui/icons-material/Emergency';
import { DEPARTMENTS } from '../data/hospitalData';
import { Department } from '../types/hospital';

interface DepartmentsSectionProps {
  onSelectDepartmentToBook: (departmentId: string) => void;
}

export const DepartmentsSection: React.FC<DepartmentsSectionProps> = ({ onSelectDepartmentToBook }) => {
  const [selectedModalDept, setSelectedModalDept] = useState<Department | null>(null);

  // Helper to pick matching Material UI Icon
  const getDepartmentIcon = (iconName: string) => {
    switch (iconName) {
      case 'Favorite':
        return <FavoriteIcon sx={{ fontSize: 28 }} className="text-rose-600" />;
      case 'AccessibilityNew':
        return <AccessibilityNewIcon sx={{ fontSize: 28 }} className="text-amber-600" />;
      case 'PregnantWoman':
        return <PregnantWomanIcon sx={{ fontSize: 28 }} className="text-pink-600" />;
      case 'ChildCare':
        return <ChildCareIcon sx={{ fontSize: 28 }} className="text-sky-600" />;
      case 'Psychology':
        return <PsychologyIcon sx={{ fontSize: 28 }} className="text-indigo-600" />;
      case 'Biotech':
        return <BiotechIcon sx={{ fontSize: 28 }} className="text-teal-600" />;
      case 'Air':
        return <AirIcon sx={{ fontSize: 28 }} className="text-violet-600" />;
      case 'Medication':
        return <MedicationIcon sx={{ fontSize: 28 }} className="text-emerald-600" />;
      default:
        return <LocalHospitalIcon sx={{ fontSize: 28 }} className="text-teal-600" />;
    }
  };

  return (
    <section id="departments" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-teal-800 bg-teal-100/80 px-3 py-1 rounded-full">
            Centres of Clinical Excellence
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 font-serif mt-3">
            Comprehensive Medical Specialties
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            State-of-the-art clinical infrastructure, advanced diagnostic imaging, and senior consultants 
            delivering patient-first medical treatments.
          </p>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.id}
              id={`dept-card-${dept.id}`}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Top icon and badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getDepartmentIcon(dept.iconName)}
                  </div>
                  {dept.emergencyAvailable ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded-full">
                      <EmergencyIcon sx={{ fontSize: 12 }} />
                      24/7 Emergency
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      OPD Specialty
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-900 font-serif mb-2 group-hover:text-teal-800 transition-colors">
                  {dept.name}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                  {dept.shortDesc}
                </p>

                {/* Key clinical offerings bullets */}
                <div className="space-y-1.5 mb-4 border-t border-slate-100 pt-3">
                  {dept.keyServices.slice(0, 3).map((service, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircleIcon sx={{ fontSize: 14 }} className="text-teal-600 shrink-0" />
                      <span className="truncate">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Details & Direct Book Actions */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <AccessTimeIcon sx={{ fontSize: 14 }} className="text-slate-400" />
                    {dept.opdHours}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedModalDept(dept)}
                    className="w-full text-xs font-semibold py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 transition cursor-pointer"
                    id={`btn-view-dept-${dept.id}`}
                  >
                    View Details
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectDepartmentToBook(dept.id)}
                    className="w-full text-xs font-bold py-2 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white transition flex items-center justify-center gap-1 cursor-pointer shadow-2xs"
                    id={`btn-book-dept-${dept.id}`}
                  >
                    <span>Book OPD</span>
                    <ArrowForwardIcon sx={{ fontSize: 13 }} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Department Detail Modal */}
      {selectedModalDept && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white">
                  {getDepartmentIcon(selectedModalDept.iconName)}
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif">{selectedModalDept.name}</h3>
                  <p className="text-xs text-slate-300">Lead Consultant: {selectedModalDept.headDoctor}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedModalDept(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-slate-800">
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  About the Department
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedModalDept.fullDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Specialized Procedures & Services
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedModalDept.keyServices.map((service, idx) => (
                    <div key={idx} className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-medium text-slate-800 flex items-center gap-2">
                      <CheckCircleIcon sx={{ fontSize: 15 }} className="text-teal-600 shrink-0" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Common Symptoms Treated in this OPD
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedModalDept.commonSymptoms.map((symptom, idx) => (
                    <span key={idx} className="text-xs bg-teal-50 border border-teal-200 text-teal-900 px-3 py-1 rounded-full">
                      {symptom}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-slate-100 rounded-xl flex items-center justify-between text-xs text-slate-700">
                <div>
                  <span className="font-semibold block">OPD Hours:</span>
                  <span>{selectedModalDept.opdHours} (Mon - Sat)</span>
                </div>
                <div>
                  <span className="font-semibold block">Casualty / Emergency:</span>
                  <span className={selectedModalDept.emergencyAvailable ? 'text-rose-700 font-bold' : 'text-slate-600'}>
                    {selectedModalDept.emergencyAvailable ? '24/7 Available' : 'By Appointment'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedModalDept(null)}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  const deptId = selectedModalDept.id;
                  setSelectedModalDept(null);
                  onSelectDepartmentToBook(deptId);
                }}
                className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow-sm transition flex items-center gap-1.5 cursor-pointer"
                id="modal-book-consultation-btn"
              >
                <CalendarMonthIcon sx={{ fontSize: 16 }} />
                <span>Book OPD Consultation</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
