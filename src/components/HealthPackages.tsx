import React, { useState } from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BiotechIcon from '@mui/icons-material/Biotech';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { HEALTH_PACKAGES } from '../data/hospitalData';
import { HealthPackage } from '../types/hospital';

interface HealthPackagesProps {
  onBookPackage: (pkg: HealthPackage) => void;
}

export const HealthPackages: React.FC<HealthPackagesProps> = ({ onBookPackage }) => {
  const [expandedPkgId, setExpandedPkgId] = useState<string | null>(HEALTH_PACKAGES[0].id);

  const toggleExpand = (id: string) => {
    setExpandedPkgId(expandedPkgId === id ? null : id);
  };

  return (
    <section id="packages" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-teal-800 bg-teal-100/80 px-3 py-1 rounded-full">
            Preventive Diagnostics & Wellness
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 font-serif mt-3">
            Affordable Health Checkup Packages
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Early detection prevents critical complications. Get 100% accurate computerized lab results with 
            consultation by senior specialist physicians in Secunderabad.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HEALTH_PACKAGES.map((pkg) => {
            const isExpanded = expandedPkgId === pkg.id;
            return (
              <div
                key={pkg.id}
                id={`package-card-${pkg.id}`}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Top Badge & Discount Ribbon */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200 px-2.5 py-0.5 rounded-md">
                      {pkg.category} Screening
                    </span>
                    <span className="text-xs font-extrabold bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded-full">
                      SAVE {pkg.discountPercent}% OFF
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-serif leading-tight">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{pkg.tagline}</p>

                  {/* Pricing Display */}
                  <div className="flex items-baseline gap-3 my-4">
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      ₹{pkg.discountedPrice}
                    </span>
                    <span className="text-sm text-slate-400 line-through">
                      ₹{pkg.originalPrice}
                    </span>
                    <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                      {pkg.testsCount} Tests Included
                    </span>
                  </div>

                  {/* Highlights Pill Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {pkg.highlights.map((h, i) => (
                      <span key={i} className="text-[11px] bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md flex items-center gap-1">
                        <CheckCircleIcon sx={{ fontSize: 13 }} className="text-teal-600" />
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Fasting & Report Delivery info */}
                  <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 grid grid-cols-2 gap-2 mb-4">
                    <div className="flex items-center gap-1.5">
                      <FastfoodIcon sx={{ fontSize: 15 }} className="text-amber-600" />
                      <span>{pkg.fastingRequired ? '10-12 Hrs Fasting Req.' : 'No Fasting Req.'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <AccessTimeIcon sx={{ fontSize: 15 }} className="text-teal-600" />
                      <span>{pkg.turnaroundTime}</span>
                    </div>
                  </div>

                  {/* Collapsible Included Tests Parameters List */}
                  <div className="border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleExpand(pkg.id)}
                      className="w-full flex items-center justify-between text-xs font-bold text-teal-800 hover:text-teal-900 cursor-pointer py-1"
                    >
                      <span>
                        {isExpanded ? 'Hide Included Tests Breakdown' : `View All ${pkg.testsCount} Included Parameters`}
                      </span>
                      {isExpanded ? <ExpandLessIcon sx={{ fontSize: 18 }} /> : <ExpandMoreIcon sx={{ fontSize: 18 }} />}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 space-y-1.5 bg-slate-50/70 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-700 animate-fadeIn">
                        {pkg.includedParameters.map((param, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <span className="text-teal-600 font-bold">•</span>
                            <span className="leading-snug">{param}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Book Package CTA */}
                <div className="pt-4 mt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onBookPackage(pkg)}
                    className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-3 px-4 rounded-xl shadow-sm hover:shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
                    id={`book-pkg-btn-${pkg.id}`}
                  >
                    <BiotechIcon sx={{ fontSize: 18 }} />
                    <span>Book Health Checkup @ ₹{pkg.discountedPrice}</span>
                    <ArrowForwardIcon sx={{ fontSize: 16 }} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
