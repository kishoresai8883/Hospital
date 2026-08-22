import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import VideoCameraFrontIcon from '@mui/icons-material/VideoCameraFront';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import { Doctor, PatientAppointment } from '../types/hospital';

interface AppointmentBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDeptId?: string;
  initialDoctorId?: string;
  initialDate?: string;
  initialConsultationType?: 'In-Hospital OPD' | 'Video Consultation';
  onBookingSuccess: (appointment: PatientAppointment) => void;
}

export const AppointmentBookingModal: React.FC<AppointmentBookingModalProps> = ({
  isOpen,
  onClose,
  initialDeptId,
  initialDoctorId,
  initialDate,
  initialConsultationType = 'In-Hospital OPD',
  onBookingSuccess,
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedDeptId, setSelectedDeptId] = useState<string>(initialDeptId || DEPARTMENTS[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(initialDoctorId || DOCTORS[0].id);
  const [selectedDate, setSelectedDate] = useState<string>(initialDate || new Date().toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState<string>('10:15 AM');
  const [consultationType, setConsultationType] = useState<'In-Hospital OPD' | 'Video Consultation'>(initialConsultationType);
  const [paymentMode, setPaymentMode] = useState<'Pay at Hospital' | 'UPI / Online' | 'Insurance / TPA'>('Pay at Hospital');

  // Patient form fields
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState<number | ''>('');
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [patientType, setPatientType] = useState<'New Patient' | 'Follow-up Patient'>('New Patient');

  // Completed booking state
  const [completedBooking, setCompletedBooking] = useState<PatientAppointment | null>(null);

  // Sync initial props when opened
  useEffect(() => {
    if (initialDeptId) setSelectedDeptId(initialDeptId);
    if (initialDoctorId) setSelectedDoctorId(initialDoctorId);
    if (initialDate) setSelectedDate(initialDate);
    if (initialConsultationType) setConsultationType(initialConsultationType);
    setCurrentStep(1);
    setCompletedBooking(null);
  }, [isOpen, initialDeptId, initialDoctorId, initialDate, initialConsultationType]);

  const selectedDoctor = DOCTORS.find((d) => d.id === selectedDoctorId) || DOCTORS[0];
  const selectedDepartment = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];

  // Doctors filtered by selected department
  const filteredDoctors = DOCTORS.filter((d) => d.specialtyId === selectedDeptId);

  const handleDeptSelect = (deptId: string) => {
    setSelectedDeptId(deptId);
    const firstDoc = DOCTORS.find((d) => d.specialtyId === deptId);
    if (firstDoc) {
      setSelectedDoctorId(firstDoc.id);
      if (firstDoc.availableSlots.length > 0) {
        setSelectedSlot(firstDoc.availableSlots[0]);
      }
    }
  };

  const handleDoctorSelect = (doc: Doctor) => {
    setSelectedDoctorId(doc.id);
    if (doc.availableSlots.length > 0) {
      setSelectedSlot(doc.availableSlots[0]);
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientPhone || !patientAge) {
      alert('Please fill all required patient details (Name, Age, Mobile Number).');
      return;
    }

    const randomToken = Math.floor(Math.random() * 25) + 5;
    const randomId = `LH-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newAppointment: PatientAppointment = {
      appointmentId: randomId,
      tokenNumber: randomToken,
      doctor: selectedDoctor,
      departmentName: selectedDepartment.name,
      patientName,
      patientAge: Number(patientAge),
      patientGender,
      patientPhone,
      patientEmail: patientEmail || 'care@lakshmihospital.org',
      appointmentDate: selectedDate,
      appointmentTime: selectedSlot,
      consultationType,
      symptoms: symptoms || 'Routine consultation',
      paymentMode,
      bookingTimestamp: new Date().toISOString(),
      status: 'Confirmed',
    };

    setCompletedBooking(newAppointment);
    onBookingSuccess(newAppointment);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // safe fallback
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAddToCalendar = () => {
    if (!completedBooking) return;
    const title = encodeURIComponent(`Doctor Appointment: ${completedBooking.doctor.name} at Lakshmi Hospital`);
    const details = encodeURIComponent(`Appointment ID: ${completedBooking.appointmentId}\nToken No: #${completedBooking.tokenNumber}\nRoom: ${completedBooking.doctor.roomNo}\nAddress: Lakshmi Hospital, Rukminipuri, Secunderabad`);
    const location = encodeURIComponent('Lakshmi Hospital, Rukminipuri, Secunderabad, Telangana 500047');
    const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
    window.open(calUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div
      id="booking-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6"
    >
      <div
        id="booking-modal-container"
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Modal Top Header */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-700 flex items-center justify-center text-white">
              <LocalHospitalIcon sx={{ fontSize: 22 }} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-serif leading-tight">
                {completedBooking ? 'Appointment Confirmed & Token Generated' : 'Book Outpatient (OPD) Consultation'}
              </h2>
              <p className="text-xs text-slate-400">
                {completedBooking ? `Reference: ${completedBooking.appointmentId}` : 'Lakshmi Hospital & Multi-Speciality Care, Secunderabad'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            id="close-booking-modal-btn"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            aria-label="Close modal"
          >
            <CloseIcon sx={{ fontSize: 22 }} />
          </button>
        </div>

        {/* Multi-step progress tracker (only if not completed) */}
        {!completedBooking && (
          <div className="bg-slate-100/80 px-3 sm:px-6 py-2 border-b border-slate-200 shrink-0">
            <div className="grid grid-cols-3 gap-1.5 text-[11px] sm:text-xs font-semibold text-center">
              <div
                className={`py-1.5 px-1.5 rounded-md flex items-center justify-center gap-1 transition ${
                  currentStep === 1
                    ? 'bg-teal-700 text-white shadow-xs'
                    : currentStep > 1
                    ? 'bg-teal-100 text-teal-900'
                    : 'text-slate-500'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-black/20 text-[9px] flex items-center justify-center shrink-0">1</span>
                <span className="truncate">Doctor & Dept</span>
              </div>

              <div
                className={`py-1.5 px-1.5 rounded-md flex items-center justify-center gap-1 transition ${
                  currentStep === 2
                    ? 'bg-teal-700 text-white shadow-xs'
                    : currentStep > 2
                    ? 'bg-teal-100 text-teal-900'
                    : 'text-slate-500'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-black/20 text-[9px] flex items-center justify-center shrink-0">2</span>
                <span className="truncate">Date & Slot</span>
              </div>

              <div
                className={`py-1.5 px-1.5 rounded-md flex items-center justify-center gap-1 transition ${
                  currentStep === 3
                    ? 'bg-teal-700 text-white shadow-xs'
                    : currentStep > 3
                    ? 'bg-teal-100 text-teal-900'
                    : 'text-slate-500'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-black/20 text-[9px] flex items-center justify-center shrink-0">3</span>
                <span className="truncate">Patient Info</span>
              </div>
            </div>
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 text-slate-800">
          {/* STEP 1: Select Department & Doctor */}
          {!completedBooking && currentStep === 1 && (
            <div className="space-y-6">
              {/* Department Pills */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  1. Choose Medical Specialty
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => handleDeptSelect(dept.id)}
                      className={`text-left p-2.5 rounded-xl border text-xs font-medium transition cursor-pointer flex items-center justify-between ${
                        selectedDeptId === dept.id
                          ? 'border-teal-700 bg-teal-50 text-teal-950 ring-1 ring-teal-700 shadow-2xs font-semibold'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <span className="truncate">{dept.name}</span>
                      {selectedDeptId === dept.id && (
                        <CheckCircleIcon sx={{ fontSize: 16 }} className="text-teal-700 shrink-0 ml-1" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Doctors List under Selected Specialty */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    2. Select Specialist Doctor ({filteredDoctors.length} Available)
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredDoctors.map((doc) => {
                    const isSelected = selectedDoctorId === doc.id;
                    return (
                      <div
                        key={doc.id}
                        onClick={() => handleDoctorSelect(doc)}
                        className={`p-3 sm:p-3.5 rounded-xl border cursor-pointer transition flex gap-3 items-start relative ${
                          isSelected
                            ? 'border-teal-700 bg-teal-50/60 ring-2 ring-teal-700 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <img
                          src={doc.image}
                          alt={doc.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover shrink-0 border border-slate-200"
                        />
                        <div className="flex-1 min-w-0 pr-4 sm:pr-0">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900 leading-tight truncate">{doc.name}</h4>
                          <p className="text-[11px] text-teal-800 font-medium truncate mt-0.5">{doc.qualification}</p>
                          <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
                            <span>{doc.experience}+ yrs exp</span>
                            <span>•</span>
                            <span className="font-semibold text-slate-700">Fee: ₹{doc.consultationFee}</span>
                          </p>
                          <div className="mt-1.5 flex items-center gap-1.5">
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-medium">
                              {doc.nextAvailable}
                            </span>
                            <span className="text-[10px] text-slate-500">{doc.roomNo}</span>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="absolute top-2.5 right-2.5">
                            <CheckCircleIcon sx={{ fontSize: 18 }} className="text-teal-700" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Consultation Type Selector */}
              <div className="pt-2 border-t border-slate-200">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  3. Consultation Mode
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setConsultationType('In-Hospital OPD')}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition flex items-center gap-3 ${
                      consultationType === 'In-Hospital OPD'
                        ? 'border-teal-700 bg-teal-50 ring-1 ring-teal-700'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center shrink-0">
                      <LocalHospitalIcon sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">In-Hospital OPD Visit</div>
                      <div className="text-[11px] text-slate-500">Visit Hospital Clinic in Secunderabad</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConsultationType('Video Consultation')}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition flex items-center gap-3 ${
                      consultationType === 'Video Consultation'
                        ? 'border-teal-700 bg-teal-50 ring-1 ring-teal-700'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-700 text-white flex items-center justify-center shrink-0">
                      <VideoCameraFrontIcon sx={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Online Video Tele-OPD</div>
                      <div className="text-[11px] text-slate-500">Consult Doctor from home via HD Video link</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Date & Time Slot Selection */}
          {!completedBooking && currentStep === 2 && (
            <div className="space-y-6">
              {/* Doctor Summary Banner */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-lg object-cover border border-slate-200"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{selectedDoctor.name}</h4>
                    <p className="text-xs text-teal-800">{selectedDoctor.specialtyName}</p>
                    <p className="text-[11px] text-slate-500">{selectedDoctor.opdTimings}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Consultation Fee</div>
                  <div className="text-base font-bold text-slate-900">₹{selectedDoctor.consultationFee}</div>
                </div>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Appointment Date
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[0, 1, 2, 3].map((offset) => {
                    const d = new Date();
                    d.setDate(d.getDate() + offset);
                    const isoDate = d.toISOString().split('T')[0];
                    const dayName = offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
                    const dateFormatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    const isSelected = selectedDate === isoDate;

                    return (
                      <button
                        key={isoDate}
                        type="button"
                        onClick={() => setSelectedDate(isoDate)}
                        className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                          isSelected
                            ? 'border-teal-700 bg-teal-700 text-white shadow-sm font-bold'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <div className="text-xs">{dayName}</div>
                        <div className="text-sm font-extrabold mt-0.5">{dateFormatted}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <span className="text-xs text-slate-500">Or pick custom date:</span>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="border border-slate-300 rounded-lg px-3 py-1 text-xs text-slate-800 focus:ring-1 focus:ring-teal-700"
                  />
                </div>
              </div>

              {/* Time Slots Breakdown */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Available Time Slot
                </label>

                {/* Morning slots */}
                <div className="mb-3">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">
                    Morning Session (9:00 AM - 1:00 PM)
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {selectedDoctor.availableSlots
                      .filter((s) => s.includes('AM'))
                      .map((slot) => {
                        const isSelected = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2 px-3 rounded-lg border text-xs font-semibold text-center transition cursor-pointer ${
                              isSelected
                                ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                                : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-800'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* Evening slots */}
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">
                    Evening Session (4:30 PM - 8:30 PM)
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {selectedDoctor.availableSlots
                      .filter((s) => s.includes('PM'))
                      .map((slot) => {
                        const isSelected = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2 px-3 rounded-lg border text-xs font-semibold text-center transition cursor-pointer ${
                              isSelected
                                ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                                : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-800'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Patient Information & Payment Mode */}
          {!completedBooking && currentStep === 3 && (
            <form id="patient-details-form" onSubmit={handleFinalSubmit} className="space-y-4">
              {/* Patient Type toggle */}
              <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Patient Status:</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPatientType('New Patient')}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                      patientType === 'New Patient'
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    New Patient
                  </button>
                  <button
                    type="button"
                    onClick={() => setPatientType('Follow-up Patient')}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                      patientType === 'Follow-up Patient'
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Follow-up / Existing OP
                  </button>
                </div>
              </div>

              {/* Patient Name & Age / Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Patient Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                      id="patient-input-name"
                      required
                    />
                  </div>
                </div>

                <div className="sm:col-span-6 grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Age (Years) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="120"
                      placeholder="e.g. 45"
                      value={patientAge}
                      onChange={(e) => setPatientAge(e.target.value === '' ? '' : Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-700"
                      id="patient-input-age"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                    <select
                      value={patientGender}
                      onChange={(e) => setPatientGender(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-700"
                      id="patient-select-gender"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Mobile Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mobile Phone Number (for WhatsApp Token) <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-300 bg-slate-100 text-slate-600 text-xs font-semibold">
                      +91
                    </span>
                    <input
                      type="tel"
                      placeholder="98480 12345"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-r-lg px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-700"
                      id="patient-input-phone"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="patient@example.com"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-teal-700"
                    id="patient-input-email"
                  />
                </div>
              </div>

              {/* Chief Complaints / Symptoms */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Reason for Visit / Symptoms (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Chest discomfort, severe knee pain for 2 weeks, routine sugar follow-up..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-teal-700"
                  id="patient-input-symptoms"
                />
              </div>

              {/* Payment Mode Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Payment Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <label
                    className={`p-2.5 rounded-lg border text-xs cursor-pointer text-center font-medium transition ${
                      paymentMode === 'Pay at Hospital'
                        ? 'border-teal-700 bg-teal-50 text-teal-900 font-bold ring-1 ring-teal-700'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMode"
                      className="sr-only"
                      checked={paymentMode === 'Pay at Hospital'}
                      onChange={() => setPaymentMode('Pay at Hospital')}
                    />
                    <span>Pay at Hospital Counter</span>
                  </label>

                  <label
                    className={`p-2.5 rounded-lg border text-xs cursor-pointer text-center font-medium transition ${
                      paymentMode === 'UPI / Online'
                        ? 'border-teal-700 bg-teal-50 text-teal-900 font-bold ring-1 ring-teal-700'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMode"
                      className="sr-only"
                      checked={paymentMode === 'UPI / Online'}
                      onChange={() => setPaymentMode('UPI / Online')}
                    />
                    <span>UPI / GPay / Card</span>
                  </label>

                  <label
                    className={`p-2.5 rounded-lg border text-xs cursor-pointer text-center font-medium transition ${
                      paymentMode === 'Insurance / TPA'
                        ? 'border-teal-700 bg-teal-50 text-teal-900 font-bold ring-1 ring-teal-700'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMode"
                      className="sr-only"
                      checked={paymentMode === 'Insurance / TPA'}
                      onChange={() => setPaymentMode('Insurance / TPA')}
                    />
                    <span>Cashless TPA / EHS</span>
                  </label>
                </div>
              </div>

              {/* Consultation Summary preview */}
              <div className="bg-slate-100 p-3 rounded-xl text-xs space-y-1 text-slate-700">
                <div className="flex justify-between">
                  <span>Doctor:</span>
                  <span className="font-bold text-slate-900">{selectedDoctor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date & Slot:</span>
                  <span className="font-semibold text-teal-800">
                    {new Date(selectedDate).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}{' '}
                    at {selectedSlot}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Room:</span>
                  <span>{selectedDoctor.roomNo}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-1 font-bold">
                  <span>Total Consultation Amount:</span>
                  <span className="text-slate-900">₹{selectedDoctor.consultationFee}</span>
                </div>
              </div>
            </form>
          )}

          {/* STEP 4: COMPLETED BOOKING CONFIRMATION SLIP */}
          {completedBooking && (
            <div id="booking-confirmation-slip" className="space-y-6 animate-fadeIn">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircleIcon sx={{ fontSize: 38 }} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-serif">Appointment Confirmed Successfully!</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  A digital token and SMS confirmation have been dispatched to{' '}
                  <strong className="text-slate-900">+91 {completedBooking.patientPhone}</strong>.
                </p>
              </div>

              {/* Digital Token Board Card */}
              <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-2xl p-5 sm:p-6 shadow-xl border border-teal-800/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <LocalHospitalIcon sx={{ fontSize: 140 }} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between border-b border-teal-800/60 pb-4 mb-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-teal-400 block">
                        Lakshmi Hospital OPD Digital Token
                      </span>
                      <h4 className="text-lg font-bold font-serif">{completedBooking.doctor.name}</h4>
                      <p className="text-xs text-slate-300">{completedBooking.departmentName}</p>
                    </div>

                    <div className="text-center bg-teal-500/20 border border-teal-400/40 rounded-xl px-4 py-2">
                      <span className="text-[10px] uppercase tracking-wider text-teal-200 block">Token Number</span>
                      <span className="text-2xl sm:text-3xl font-extrabold text-teal-300 font-mono">
                        #{completedBooking.tokenNumber}
                      </span>
                    </div>
                  </div>

                  {/* Key metadata grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Patient Name</span>
                      <strong className="text-white text-sm">{completedBooking.patientName}</strong>
                      <span className="text-[11px] text-slate-400 block">
                        {completedBooking.patientAge}y • {completedBooking.patientGender}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px]">Date & Reporting Time</span>
                      <strong className="text-teal-300 text-sm">
                        {new Date(completedBooking.appointmentDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </strong>
                      <span className="text-[11px] text-white block font-medium">{completedBooking.appointmentTime}</span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px]">Consultation Room</span>
                      <strong className="text-white text-sm">{completedBooking.doctor.roomNo}</strong>
                      <span className="text-[11px] text-slate-400 block">{completedBooking.consultationType}</span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px]">Booking Reference</span>
                      <strong className="text-amber-300 font-mono text-sm">{completedBooking.appointmentId}</strong>
                      <span className="text-[10px] text-emerald-400 block font-medium">Payment: {completedBooking.paymentMode}</span>
                    </div>
                  </div>

                  {/* Hospital Location Reminder */}
                  <div className="mt-4 pt-3 border-t border-teal-800/60 flex items-center justify-between text-xs text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <LocationOnIcon sx={{ fontSize: 15 }} className="text-teal-400 shrink-0" />
                      <span>Plot 12-1-84, Near Anand Bagh / Rukminipuri, Malkajgiri, Secunderabad</span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[11px] text-teal-300">
                      <QrCode2Icon sx={{ fontSize: 18 }} />
                      <span>Valid on Gate Entry</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  id="print-appointment-slip-btn"
                >
                  <PrintIcon sx={{ fontSize: 16 }} />
                  <span>Print Appointment Slip</span>
                </button>

                <button
                  type="button"
                  onClick={handleAddToCalendar}
                  className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  id="add-to-calendar-btn"
                >
                  <EventAvailableIcon sx={{ fontSize: 16 }} />
                  <span>Add to Google Calendar</span>
                </button>

                <a
                  href={`https://wa.me/91${completedBooking.patientPhone}?text=${encodeURIComponent(
                    `Lakshmi Hospital Appointment Confirmation:\nToken: #${completedBooking.tokenNumber}\nID: ${completedBooking.appointmentId}\nDoctor: ${completedBooking.doctor.name}\nTime: ${completedBooking.appointmentDate} at ${completedBooking.appointmentTime}\nRoom: ${completedBooking.doctor.roomNo}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition flex items-center justify-center gap-1.5 shadow-xs"
                  id="whatsapp-share-slip-btn"
                >
                  <WhatsAppIcon sx={{ fontSize: 16 }} />
                  <span>Share on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Footer Navigation */}
        <div className="bg-slate-50 border-t border-slate-200 px-5 py-3.5 flex items-center justify-between shrink-0">
          {!completedBooking ? (
            <>
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => (prev - 1) as any)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 hover:bg-white transition flex items-center gap-1 cursor-pointer"
                  id="booking-step-back-btn"
                >
                  <ArrowBackIcon sx={{ fontSize: 16 }} />
                  <span>Previous</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => (prev + 1) as any)}
                  className="bg-teal-700 hover:bg-teal-800 text-white px-5 py-2.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                  id="booking-step-next-btn"
                >
                  <span>
                    {currentStep === 1 ? 'Proceed to Date & Slot' : 'Proceed to Patient Info'}
                  </span>
                  <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </button>
              ) : (
                <button
                  type="submit"
                  form="patient-details-form"
                  className="bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-800 hover:to-teal-900 text-white px-6 py-2.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-md cursor-pointer"
                  id="booking-step-confirm-btn"
                >
                  <CheckCircleIcon sx={{ fontSize: 16 }} />
                  <span>Confirm & Generate Token</span>
                </button>
              )}
            </>
          ) : (
            <div className="w-full flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setCompletedBooking(null);
                  setCurrentStep(1);
                }}
                className="text-xs font-bold text-teal-800 hover:underline cursor-pointer"
                id="book-another-appointment-btn"
              >
                + Book Another Consultation
              </button>

              <button
                type="button"
                onClick={onClose}
                className="bg-slate-900 hover:bg-black text-white px-6 py-2 rounded-lg text-xs font-bold transition cursor-pointer"
                id="done-booking-btn"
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
