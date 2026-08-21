import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmergencyIcon from '@mui/icons-material/Emergency';
import { HOSPITAL_INFO } from '../data/hospitalData';

interface AmbulanceRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AmbulanceRequestModal: React.FC<AmbulanceRequestModalProps> = ({ isOpen, onClose }) => {
  const [callerName, setCallerName] = useState('');
  const [callerPhone, setCallerPhone] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');
  const [patientCondition, setPatientCondition] = useState('Cardiac / Chest Pain');
  const [ambulanceType, setAmbulanceType] = useState<'Basic Life Support (BLS)' | 'Advanced Cardiac ICU on Wheels (ALS)'>('Advanced Cardiac ICU on Wheels (ALS)');
  const [isDispatched, setIsDispatched] = useState(false);
  const [driverEta, setDriverEta] = useState(12);

  if (!isOpen) return null;

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callerPhone || !pickupAddress) {
      alert('Please provide your phone number and pickup landmark in Malkajgiri / Secunderabad.');
      return;
    }
    setIsDispatched(true);
    setDriverEta(Math.floor(Math.random() * 6) + 8); // 8-14 mins
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-rose-300 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-600/40 border border-rose-400 flex items-center justify-center">
              <EmergencyIcon sx={{ fontSize: 22 }} className="text-rose-200 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold font-serif">Emergency Ambulance Dispatch</h3>
              <p className="text-xs text-rose-200">24x7 GPS Tracked Ambulance Fleet • Malkajgiri & Secunderabad</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-300 hover:text-white transition">
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 text-slate-800 space-y-4">
          {!isDispatched ? (
            <form onSubmit={handleDispatch} className="space-y-4">
              <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl flex items-center justify-between text-xs text-rose-900">
                <span className="font-bold flex items-center gap-1">
                  <PhoneInTalkIcon sx={{ fontSize: 16 }} className="text-rose-700" />
                  Instant Direct Hotline:
                </span>
                <a
                  href={`tel:${HOSPITAL_INFO.ambulanceHelpline.replace(/\s+/g, '')}`}
                  className="font-extrabold text-rose-700 underline text-sm"
                >
                  {HOSPITAL_INFO.ambulanceHelpline}
                </a>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pickup Location & Landmark in Secunderabad / Malkajgiri <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <LocationOnIcon sx={{ fontSize: 18 }} className="absolute left-3 top-2.5 text-slate-400" />
                  <textarea
                    rows={2}
                    placeholder="House/Flat No, Colony (e.g. Rukminipuri, Anand Bagh, Safilguda, Geetha Nagar), Landmark..."
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-rose-600"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Contact Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="98480 12345"
                    value={callerPhone}
                    onChange={(e) => setCallerPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs text-slate-900 focus:ring-2 focus:ring-rose-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Patient Name (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. S. Sharma"
                    value={callerName}
                    onChange={(e) => setCallerName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs text-slate-900 focus:ring-2 focus:ring-rose-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Emergency Nature</label>
                <select
                  value={patientCondition}
                  onChange={(e) => setPatientCondition(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                >
                  <option value="Cardiac / Chest Pain">Cardiac Emergency / Chest Pain / Breathlessness</option>
                  <option value="Road Accident / Fracture">Road Accident / Trauma / Bleeding</option>
                  <option value="Stroke / Unconsciousness">Brain Stroke / Facial Droop / Unconscious</option>
                  <option value="Maternity / Labor Pain">Maternity Emergency / Labor Pain</option>
                  <option value="Senior Citizen / Pediatric Fever">Senior Citizen / Pediatric Critical</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ambulance Vehicle Type</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setAmbulanceType('Advanced Cardiac ICU on Wheels (ALS)')}
                    className={`p-2.5 rounded-lg border text-left cursor-pointer transition ${
                      ambulanceType.includes('ALS')
                        ? 'border-rose-600 bg-rose-50 text-rose-950 font-bold ring-1 ring-rose-600'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <strong>Advanced ICU (ALS)</strong>
                    <span className="block text-[10px] text-slate-500">With Ventilator & Paramedic</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAmbulanceType('Basic Life Support (BLS)')}
                    className={`p-2.5 rounded-lg border text-left cursor-pointer transition ${
                      ambulanceType.includes('BLS')
                        ? 'border-rose-600 bg-rose-50 text-rose-950 font-bold ring-1 ring-rose-600'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <strong>Basic BLS</strong>
                    <span className="block text-[10px] text-slate-500">Oxygen & Stretcher</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-700 to-rose-900 hover:from-rose-800 hover:to-black text-white font-bold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-sm"
                id="ambulance-submit-dispatch-btn"
              >
                <DirectionsCarIcon />
                <span>Confirm & Dispatch Nearest Ambulance</span>
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-3 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircleIcon sx={{ fontSize: 36 }} />
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-900 font-serif">Ambulance Dispatched!</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Lakshmi Hospital Emergency Unit #4 is en route to <strong className="text-slate-900">{pickupAddress}</strong>.
                </p>
              </div>

              <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated Arrival Time:</span>
                  <span className="font-extrabold text-amber-300 text-sm font-mono">{driverEta} Minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Assigned Paramedic:</span>
                  <span>Team Leader Rajesh (EMT-A)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Driver Mobile:</span>
                  <a href={`tel:${HOSPITAL_INFO.ambulanceHelpline.replace(/\s+/g, '')}`} className="text-teal-300 font-bold underline">
                    {HOSPITAL_INFO.ambulanceHelpline}
                  </a>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-lg text-xs text-left">
                <strong>Emergency Instructions while waiting:</strong>
                <ul className="list-disc pl-4 mt-1 text-[11px] space-y-0.5 text-amber-800">
                  <li>Keep patient seated or lying in a well-ventilated area.</li>
                  <li>Have any previous prescriptions or doctor summaries ready.</li>
                  <li>Ensure someone is at the colony gate or main road to guide the ambulance.</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-lg text-xs hover:bg-black"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
