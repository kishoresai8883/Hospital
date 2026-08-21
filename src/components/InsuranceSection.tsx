import React from 'react';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import { INSURANCE_PROVIDERS, HOSPITAL_INFO } from '../data/hospitalData';

export const InsuranceSection: React.FC = () => {
  return (
    <section id="insurance" className="py-16 sm:py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-800/80 border border-teal-600/50 text-teal-300 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            <HealthAndSafetyIcon sx={{ fontSize: 16 }} />
            <span>100% Cashless Hospitalization</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif">
            Empanelled Insurance & Cashless TPAs
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2">
            Hassle-free, zero out-of-pocket hospitalization with all major private health insurers, 
            corporate TPAs, and Telangana Government schemes (Aarogyasri / EHS).
          </p>
        </div>

        {/* Insurance Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-10">
          {INSURANCE_PROVIDERS.map((ins, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5 text-center flex flex-col items-center justify-center gap-2 hover:bg-slate-700/80 hover:border-teal-400/50 transition-all shadow-sm"
            >
              <div className="w-8 h-8 rounded-full bg-teal-900/60 border border-teal-500/40 flex items-center justify-center text-teal-300">
                <AccountBalanceIcon sx={{ fontSize: 18 }} />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-100 block leading-tight">
                  {ins.name}
                </span>
                <span className="text-[10px] text-teal-400 font-medium mt-0.5 inline-block">
                  {ins.type === 'Govt' ? 'Govt Scheme' : ins.type === 'TPA' ? 'Third-Party Admin' : 'Cashless Partner'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Cashless Admission Workflow Box */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-6 sm:p-8">
          <h3 className="text-lg font-bold font-serif text-teal-300 mb-4 text-center sm:text-left">
            How Cashless Admission Works at Lakshmi Hospital
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div className="flex gap-3">
              <span className="w-7 h-7 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <strong className="text-white block text-sm mb-1 font-serif">Show Health Card</strong>
                <p className="text-slate-300 leading-relaxed">
                  Present your insurance e-card or policy number along with Government ID (Aadhaar / PAN) at our 24/7 TPA Desk.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="w-7 h-7 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <div>
                <strong className="text-white block text-sm mb-1 font-serif">Fast Pre-Authorization</strong>
                <p className="text-slate-300 leading-relaxed">
                  Our dedicated insurance coordinators submit initial approval request directly to your insurer within 30 minutes.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="w-7 h-7 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <div>
                <strong className="text-white block text-sm mb-1 font-serif">Zero Cash Discharge</strong>
                <p className="text-slate-300 leading-relaxed">
                  Receive world-class surgery or inpatient care with direct cashless claim settlement upon discharge.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-700 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-300">
              <span>Need help verifying your insurance coverage? Call our TPA Helpdesk: </span>
              <strong className="text-teal-300">{HOSPITAL_INFO.receptionPhone}</strong>
            </div>
            <a
              href={`tel:${HOSPITAL_INFO.receptionPhone.replace(/\s+/g, '')}`}
              className="bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs px-4 py-2 rounded-lg transition flex items-center gap-1.5"
            >
              <ContactPhoneIcon sx={{ fontSize: 16 }} />
              <span>Contact TPA Desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
