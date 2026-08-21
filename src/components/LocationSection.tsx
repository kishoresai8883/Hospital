import React from 'react';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TrainIcon from '@mui/icons-material/Train';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import LocalParkingIcon from '@mui/icons-material/LocalParking';
import DirectionsIcon from '@mui/icons-material/Directions';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import EmailIcon from '@mui/icons-material/Email';
import { HOSPITAL_INFO } from '../data/hospitalData';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-teal-800 bg-teal-100/80 px-3 py-1 rounded-full">
            Hospital Location & Directions
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 font-serif mt-3">
            Easy to Reach in Secunderabad & Malkajgiri
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Strategically located near Anand Bagh X Road, Rukminipuri & Safilguda with ample 
            two-wheeler and four-wheeler patient parking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Address, Visiting Hours, Transport connectivity */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {/* Address Card */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                  <LocationOnIcon sx={{ fontSize: 22 }} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-serif">Lakshmi Hospital & Multi-Speciality</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {HOSPITAL_INFO.address.street} <br />
                    {HOSPITAL_INFO.address.locality} <br />
                    {HOSPITAL_INFO.address.city}, {HOSPITAL_INFO.address.state} - {HOSPITAL_INFO.address.pincode}
                  </p>
                  <p className="text-[11px] text-teal-800 font-semibold mt-1">
                    Landmark: {HOSPITAL_INFO.address.landmark}
                  </p>
                </div>
              </div>

              {/* Direct Call & Navigation Link */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                <a
                  href={`tel:${HOSPITAL_INFO.receptionPhone.replace(/\s+/g, '')}`}
                  className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-xs py-2.5 px-3 rounded-lg text-center flex items-center justify-center gap-1.5 transition"
                >
                  <PhoneInTalkIcon sx={{ fontSize: 16 }} className="text-teal-700" />
                  <span>Call Hospital</span>
                </a>

                <a
                  href="https://maps.google.com/?q=Lakshmi+Hospital+Malkajgiri+Secunderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs py-2.5 px-3 rounded-lg text-center flex items-center justify-center gap-1.5 transition shadow-xs"
                >
                  <DirectionsIcon sx={{ fontSize: 16 }} />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Visiting Hours Card */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold font-serif text-sm">
                <AccessTimeIcon sx={{ fontSize: 18 }} className="text-teal-700" />
                <span>Visiting Hours & Timings</span>
              </div>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-medium text-slate-500">Emergency & Casualty:</span>
                  <span className="font-bold text-rose-700">24x7 Open (365 Days)</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-medium text-slate-500">OPD Consultations:</span>
                  <span className="font-semibold text-slate-900">8:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                  <span className="font-medium text-slate-500">General Ward Visiting:</span>
                  <span className="font-semibold text-slate-900">4:00 PM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-500">ICU / CCU Visiting:</span>
                  <span className="font-semibold text-slate-900">11:00 AM - 12:00 PM & 5:00 - 6:00 PM</span>
                </div>
              </div>
            </div>

            {/* Transit Connectivity Bullets */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <TrainIcon sx={{ fontSize: 20 }} className="text-teal-700 mx-auto mb-1" />
                <strong className="block text-slate-900 font-semibold">MMTS Train</strong>
                <span className="text-[10px] text-slate-500">Safilguda / Malkajgiri</span>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <DirectionsBusIcon sx={{ fontSize: 20 }} className="text-teal-700 mx-auto mb-1" />
                <strong className="block text-slate-900 font-semibold">City Bus</strong>
                <span className="text-[10px] text-slate-500">Route 16A, 16H, 24B</span>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <LocalParkingIcon sx={{ fontSize: 20 }} className="text-teal-700 mx-auto mb-1" />
                <strong className="block text-slate-900 font-semibold">Parking</strong>
                <span className="text-[10px] text-slate-500">Free Patient Parking</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Embedded Map Preview */}
          <div className="lg:col-span-7 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-md min-h-[380px] flex flex-col">
            <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Lakshmi Hospital Navigation Map (Malkajgiri - Secunderabad)</span>
              </div>
              <span className="text-slate-400">Pin Code: 500047</span>
            </div>

            <div className="flex-1 relative w-full h-full min-h-[340px]">
              <iframe
                title="Lakshmi Hospital Location Map"
                src="https://maps.google.com/maps?q=17.4474,78.5385&z=15&output=embed"
                className="w-full h-full border-0 absolute inset-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
