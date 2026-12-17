import React from 'react';
import { Clock, MapPin, Star } from 'lucide-react';
import Avatar from './Avatar';

// How the booking is shown as a small badge (OPD / Home Visit / call)
const BOOKING_BADGE = {
  'Home Visit': { short: 'HV', label: 'Home Visit', icon: MapPin },
  OPD: { short: 'OPD', label: 'OPD', icon: MapPin },
  Online: { short: 'Call', label: 'Video Call', icon: null },
  Consultation: { short: 'Consult', label: 'Consultation', icon: null },
  'ICU/IPD': { short: 'IPD', label: 'ICU/IPD', icon: MapPin },
};

// Round big counts down so it reads like "140+ Patients Treated"
const treatedLabel = (n = 0) => {
  if (n < 10) return `${n} Patient${n === 1 ? '' : 's'} Treated`;
  return `${Math.floor(n / 10) * 10}+ Patients Treated`;
};

// Patient-facing "Your Physiotherapist" card.
//  physio  : { name, prtId, profilePicture, specialization, patientsTreated, rating: { average, count } }
//  booking : (optional) { sessionType, timingLabel, statusLabel } — shows the booked timing strip
export default function PhysioCard({ physio, booking }) {
  if (!physio) return null;
  const badge = booking ? BOOKING_BADGE[booking.sessionType] : null;
  const BadgeIcon = badge?.icon;
  const hasRating = physio.rating?.count > 0;

  return (
    <div className="card space-y-4 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Your Physiotherapist</p>
        {badge && (
          <span className="badge gap-1 border border-teal-200 bg-teal-50 text-teal-700">
            {BadgeIcon && <BadgeIcon className="h-3 w-3" />}
            {badge.short} ({badge.label})
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-shrink-0">
          <Avatar src={physio.profilePicture} name={physio.name} className="h-16 w-16 text-xl" />
          <span className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-bold text-slate-900">{physio.name}</p>
          <p className="truncate text-xs text-slate-500">
            {[physio.specialization, physio.prtId].filter(Boolean).join(' • ') || 'Physiotherapist'}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            {hasRating && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-700 ring-1 ring-amber-200">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {physio.rating.average.toFixed(1)}
              </span>
            )}
            <span>• {treatedLabel(physio.patientsTreated)}</span>
          </div>
        </div>
      </div>

      {booking?.timingLabel && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-brand-50/60 px-3 py-2.5 text-xs text-slate-600">
          <span className="flex min-w-0 items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 flex-shrink-0 text-brand-600" />
            <span className="truncate">
              Booked Timing: <span className="font-semibold text-slate-900">{booking.timingLabel}</span>
            </span>
          </span>
          {booking.statusLabel && (
            <span className="badge flex-shrink-0 bg-emerald-50 text-emerald-600">{booking.statusLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}