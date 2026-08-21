import React from 'react';
import EmergencyIcon from '@mui/icons-material/Emergency';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import SpeedIcon from '@mui/icons-material/Speed';
import { HOSPITAL_INFO } from '../data/hospitalData';

interface EmergencyBannerProps {
  onOpenAmbulance: () => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ onOpenAmbulance }) => {
  return (
    <section className="bg-gradient-to-r from-rose-900 via-rose-800 to-slate-900 text-white py-6 px-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left: Emergency Status & Info */}
        <div className="flex items-start sm:items-center gap-4 text-center sm:text-left">
          <div className="w-13 h-13 rounded-2xl bg-rose-600/40 border border-rose-400/50 flex items-center justify-center text-white shrink-0 shadow-inner">
            <EmergencyIcon sx={{ fontSize: 32 }} className="text-rose-200 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-xs uppercase font-bold tracking-widest text-rose-300">
                24 Hours Open • Casualty & Trauma Center
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-serif tracking-tight mt-0.5">
              Medical Emergency in Malkajgiri / Secunderabad?
            </h3>
            <p className="text-xs text-rose-100/90 max-w-xl mt-1">
              Zero waiting time for acute cardiac, stroke, accident trauma, and pediatric emergencies. Dedicated resuscitation team on duty right now.
            </p>
          </div>
        </div>

        {/* Right: Quick Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
            className="bg-white hover:bg-rose-50 text-rose-900 font-extrabold text-sm sm:text-base px-5 py-3 rounded-xl shadow-md transition flex items-center gap-2"
            id="banner-emergency-call-btn"
          >
            <PhoneInTalkIcon className="text-rose-600 animate-bounce" />
            <span>Call: {HOSPITAL_INFO.emergencyPhone}</span>
          </a>

          <button
            onClick={onOpenAmbulance}
            className="bg-rose-700 hover:bg-rose-600 border border-rose-400/60 text-white font-bold text-sm px-4 py-3 rounded-xl transition flex items-center gap-2 cursor-pointer shadow-xs"
            id="banner-request-ambulance-btn"
          >
            <DirectionsCarIcon sx={{ fontSize: 20 }} />
            <span>Dispatch Ambulance</span>
          </button>
        </div>
      </div>
    </section>
  );
};
