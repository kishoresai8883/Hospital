import React, { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import PrintIcon from '@mui/icons-material/Print';
import EditCalendarIcon from '@mui/icons-material/EditCalendar';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import { PatientAppointment } from '../types/hospital';

interface ManageAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointments: PatientAppointment[];
  onUpdateAppointments: (updatedList: PatientAppointment[]) => void;
}

export const ManageAppointmentModal: React.FC<ManageAppointmentModalProps> = ({
  isOpen,
  onClose,
  appointments,
  onUpdateAppointments
}) => {
  const [searchKey, setSearchKey] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState<PatientAppointment | null>(null);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [newDate, setNewDate] = useState('');
  const [newSlot, setNewSlot] = useState('11:00 AM');
  const [statusMessage, setStatusMessage] = useState('');

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchKey.trim().toLowerCase();
    if (!query) return;

    const found = appointments.find(
      (a) =>
        a.appointmentId.toLowerCase().includes(query) ||
        a.patientPhone.includes(query) ||
        a.patientName.toLowerCase().includes(query)
    );

    if (found) {
      setSelectedAppointment(found);
      setStatusMessage('');
    } else {
      setSelectedAppointment(null);
      setStatusMessage('No booking found for this reference or mobile number. Please verify.');
    }
  };

  const handleCancelBooking = () => {
    if (!selectedAppointment) return;
    if (confirm('Are you sure you want to cancel this appointment?')) {
      const updated = appointments.map((a) =>
        a.appointmentId === selectedAppointment.appointmentId
          ? { ...a, status: 'Cancelled' as const }
          : a
      );
      onUpdateAppointments(updated);
      setSelectedAppointment({ ...selectedAppointment, status: 'Cancelled' });
      setStatusMessage('Appointment has been cancelled.');
    }
  };

  const handleSaveReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppointment || !newDate) return;

    const updated = appointments.map((a) =>
      a.appointmentId === selectedAppointment.appointmentId
        ? { ...a, appointmentDate: newDate, appointmentTime: newSlot, status: 'Rescheduled' as const }
        : a
    );
    onUpdateAppointments(updated);
    setSelectedAppointment({
      ...selectedAppointment,
      appointmentDate: newDate,
      appointmentTime: newSlot,
      status: 'Rescheduled'
    });
    setIsRescheduling(false);
    setStatusMessage('Appointment successfully rescheduled.');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center">
              <CalendarMonthIcon sx={{ fontSize: 18 }} />
            </div>
            <div>
              <h3 className="text-base font-bold font-serif">Manage Your Appointments</h3>
              <p className="text-xs text-slate-400">Search by Mobile Number or Reference ID (e.g. LH-2026-8941)</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white transition">
            <CloseIcon />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-5 border-b border-slate-100 bg-slate-50">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <SearchIcon sx={{ fontSize: 18 }} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Enter 10-digit Phone No or Appointment ID..."
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 focus:ring-2 focus:ring-teal-700"
                id="manage-search-input"
              />
            </div>
            <button
              type="submit"
              className="bg-teal-700 hover:bg-teal-800 text-white font-bold px-4 py-2 rounded-lg text-xs transition cursor-pointer"
              id="manage-search-btn"
            >
              Search
            </button>
          </form>

          {statusMessage && (
            <p className="text-xs text-amber-700 mt-2 font-medium">{statusMessage}</p>
          )}
        </div>

        {/* Search Result or Default Active List */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4 text-slate-800">
          {selectedAppointment ? (
            <div className="space-y-4">
              {/* Appointment Card */}
              <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-2xl p-5 relative">
                <div className="flex items-start justify-between border-b border-teal-800/60 pb-3 mb-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-teal-400">Lakshmi Hospital OPD Pass</span>
                    <h4 className="text-base font-bold font-serif">{selectedAppointment.doctor.name}</h4>
                    <p className="text-xs text-slate-300">{selectedAppointment.departmentName}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold bg-teal-500/30 px-2.5 py-1 rounded text-teal-300 block">
                      Token #{selectedAppointment.tokenNumber}
                    </span>
                    <span
                      className={`text-[10px] font-bold mt-1 inline-block px-2 py-0.5 rounded ${
                        selectedAppointment.status === 'Confirmed'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : selectedAppointment.status === 'Rescheduled'
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {selectedAppointment.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Patient</span>
                    <strong>{selectedAppointment.patientName}</strong>
                    <span className="text-[11px] text-slate-400 block">+91 {selectedAppointment.patientPhone}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block">Date & Time</span>
                    <strong className="text-teal-300">{selectedAppointment.appointmentDate}</strong>
                    <span className="text-[11px] text-white block">{selectedAppointment.appointmentTime}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block">OPD Room</span>
                    <strong>{selectedAppointment.doctor.roomNo}</strong>
                    <span className="text-[11px] text-slate-400 block">Ref: {selectedAppointment.appointmentId}</span>
                  </div>
                </div>
              </div>

              {/* Reschedule Form (if toggled) */}
              {isRescheduling ? (
                <form onSubmit={handleSaveReschedule} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 animate-fadeIn">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Select New Date & Slot
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">New Date</label>
                      <input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">New Slot</label>
                      <select
                        value={newSlot}
                        onChange={(e) => setNewSlot(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
                      >
                        {selectedAppointment.doctor.availableSlots.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => setIsRescheduling(false)}
                      className="px-3 py-1.5 border border-slate-300 text-xs font-semibold rounded-lg hover:bg-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-1.5 text-xs font-bold rounded-lg"
                    >
                      Confirm Reschedule
                    </button>
                  </div>
                </form>
              ) : (
                /* Action buttons */
                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedAppointment.status !== 'Cancelled' && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setNewDate(selectedAppointment.appointmentDate);
                          setNewSlot(selectedAppointment.appointmentTime);
                          setIsRescheduling(true);
                        }}
                        className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <EditCalendarIcon sx={{ fontSize: 16 }} />
                        <span>Reschedule Date / Slot</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCancelBooking}
                        className="bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <CancelOutlinedIcon sx={{ fontSize: 16 }} />
                        <span>Cancel Appointment</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer ml-auto"
                  >
                    <PrintIcon sx={{ fontSize: 16 }} />
                    <span>Print Slip</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Recent Bookings in Session ({appointments.length})
              </h4>
              <div className="space-y-2">
                {appointments.map((a) => (
                  <div
                    key={a.appointmentId}
                    onClick={() => setSelectedAppointment(a)}
                    className="p-3 bg-slate-50 hover:bg-teal-50/60 border border-slate-200 rounded-xl cursor-pointer transition flex items-center justify-between text-xs"
                  >
                    <div>
                      <strong className="text-slate-900 block">{a.patientName}</strong>
                      <span className="text-slate-500">
                        {a.doctor.name} • {a.appointmentDate} at {a.appointmentTime}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-teal-800 font-bold block">{a.appointmentId}</span>
                      <span className="text-[10px] text-slate-400">Token #{a.tokenNumber}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-slate-50 p-4 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="bg-slate-900 hover:bg-black text-white text-xs font-bold px-4 py-2 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
