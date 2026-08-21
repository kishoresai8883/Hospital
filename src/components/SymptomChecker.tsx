import React, { useState } from 'react';
import LiveHelpIcon from '@mui/icons-material/LiveHelp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import EmergencyIcon from '@mui/icons-material/Emergency';
import { SYMPTOM_TRIAGE_DATA, DEPARTMENTS } from '../data/hospitalData';

interface SymptomCheckerProps {
  onRouteToBooking: (departmentId: string) => void;
}

export const SymptomChecker: React.FC<SymptomCheckerProps> = ({ onRouteToBooking }) => {
  const [selectedSymptomId, setSelectedSymptomId] = useState(SYMPTOM_TRIAGE_DATA[0].id);

  const selectedTriage = SYMPTOM_TRIAGE_DATA.find((s) => s.id === selectedSymptomId) || SYMPTOM_TRIAGE_DATA[0];
  const matchedDept = DEPARTMENTS.find((d) => d.id === selectedTriage.suggestedSpecialty);

  return (
    <section className="py-14 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Heading and Symptom Select Chips */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 bg-teal-800/60 border border-teal-600/50 text-teal-300 text-xs font-semibold px-3 py-1 rounded-full">
              <LiveHelpIcon sx={{ fontSize: 16 }} />
              <span>Smart Medical Triage Assistant</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-serif leading-tight">
              Not Sure Which Specialist You Should Consult?
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Select your primary symptom or health concern below. Our clinical triage system will guide you to the 
              appropriate department and experienced doctor.
            </p>

            {/* Interactive Symptom Chips */}
            <div className="space-y-2 pt-2">
              <label className="block text-[11px] font-bold text-teal-300 uppercase tracking-wider">
                Select Your Presenting Health Concern:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SYMPTOM_TRIAGE_DATA.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedSymptomId(item.id)}
                    className={`p-3 rounded-xl border text-left text-xs font-medium transition cursor-pointer flex items-center justify-between ${
                      selectedSymptomId === item.id
                        ? 'border-teal-400 bg-teal-700/80 text-white ring-1 ring-teal-400 font-bold shadow-md'
                        : 'border-slate-700 bg-slate-800/70 hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <span className="truncate pr-1">{item.label}</span>
                    {selectedSymptomId === item.id && (
                      <CheckCircleIcon sx={{ fontSize: 16 }} className="text-teal-200 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Triage Recommendation Card */}
          <div className="lg:col-span-6">
            <div className="bg-white text-slate-900 rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Recommended Department
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    selectedTriage.urgency.includes('High')
                      ? 'bg-rose-100 text-rose-800 animate-pulse'
                      : 'bg-teal-100 text-teal-800'
                  }`}
                >
                  Urgency: {selectedTriage.urgency}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 font-serif">
                  {matchedDept ? matchedDept.name : 'Specialist Department'}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {matchedDept?.shortDesc}
                </p>
              </div>

              {/* Physician Name & OPD */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Senior Consultant:</span>
                  <strong className="text-slate-900 font-semibold">{selectedTriage.doctorName}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">OPD Timings:</span>
                  <span className="text-slate-800 font-semibold">{matchedDept?.opdHours}</span>
                </div>
              </div>

              {/* Clinical Quick Tip */}
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-xl text-xs">
                <InfoOutlinedIcon sx={{ fontSize: 16 }} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold block">Doctor's Guidance:</strong>
                  <p className="text-amber-800/90 text-[11px] mt-0.5">{selectedTriage.quickTip}</p>
                </div>
              </div>

              {/* Action */}
              <button
                type="button"
                onClick={() => onRouteToBooking(selectedTriage.suggestedSpecialty)}
                className="w-full bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white font-bold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-sm"
                id="triage-book-now-btn"
              >
                <CalendarMonthIcon sx={{ fontSize: 18 }} />
                <span>Book Appointment with {selectedTriage.doctorName}</span>
                <ArrowForwardIcon sx={{ fontSize: 16 }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
