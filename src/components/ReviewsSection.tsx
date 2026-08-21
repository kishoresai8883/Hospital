import React from 'react';
import StarIcon from '@mui/icons-material/Star';
import VerifiedIcon from '@mui/icons-material/Verified';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { TESTIMONIALS } from '../data/hospitalData';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-teal-800 bg-teal-100/80 px-3 py-1 rounded-full">
            Patient Stories & Ratings
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 font-serif mt-3">
            Trusted by Over 250,000 Families
          </h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} sx={{ fontSize: 20 }} />
              ))}
            </div>
            <span className="text-sm font-bold text-slate-900">4.8 out of 5.0</span>
            <span className="text-xs text-slate-500">• 1,450+ Verified Google Reviews</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-md transition flex flex-col justify-between relative"
            >
              <div className="absolute top-4 right-4 text-slate-200">
                <FormatQuoteIcon sx={{ fontSize: 48 }} />
              </div>

              <div>
                {/* Rating stars & verified pill */}
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <div className="flex text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <StarIcon key={i} sx={{ fontSize: 17 }} />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <VerifiedIcon sx={{ fontSize: 13 }} />
                    Verified Patient
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-4 relative z-10">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 font-serif">{t.patientName}</h4>
                  <div className="text-xs text-teal-800 font-medium">{t.treatment}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Treated by: {t.doctorName}</div>
                </div>

                <div className="text-right text-[11px] text-slate-500 flex items-center gap-1">
                  <LocationOnIcon sx={{ fontSize: 13 }} className="text-slate-400" />
                  <span>{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
