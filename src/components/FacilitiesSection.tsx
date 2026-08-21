import React from 'react';
import HealingIcon from '@mui/icons-material/Healing';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import BiotechIcon from '@mui/icons-material/Biotech';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import EmergencyIcon from '@mui/icons-material/Emergency';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { FACILITIES } from '../data/hospitalData';

export const FacilitiesSection: React.FC = () => {
  const getFacilityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Emergency':
        return <EmergencyIcon sx={{ fontSize: 26 }} className="text-rose-600" />;
      case 'Healing':
        return <HealingIcon sx={{ fontSize: 26 }} className="text-teal-600" />;
      case 'MedicalServices':
        return <MedicalServicesIcon sx={{ fontSize: 26 }} className="text-indigo-600" />;
      case 'Biotech':
        return <BiotechIcon sx={{ fontSize: 26 }} className="text-cyan-600" />;
      case 'LocalPharmacy':
        return <LocalPharmacyIcon sx={{ fontSize: 26 }} className="text-emerald-600" />;
      default:
        return <AccountBalanceIcon sx={{ fontSize: 26 }} className="text-amber-600" />;
    }
  };

  return (
    <section id="facilities" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-teal-800 bg-teal-100/80 px-3 py-1 rounded-full">
            Modern Hospital Infrastructure
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 font-serif mt-3">
            Advanced Clinical Facilities & Technology
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Built to global NABH safety standards. From HEPA-filtered modular operation suites to 
            round-the-clock diagnostic imaging and licensed blood bank.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 hover:border-teal-600/40 hover:bg-teal-50/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
                    {getFacilityIcon(facility.icon)}
                  </div>
                  <span className="text-xs font-bold bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full">
                    {facility.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 font-serif mb-2">
                  {facility.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {facility.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/70 flex items-center gap-1.5 text-xs text-teal-800 font-semibold">
                <CheckCircleIcon sx={{ fontSize: 16 }} />
                <span>Available Round the Clock</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
