import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EmergencyBanner } from './components/EmergencyBanner';
import { DepartmentsSection } from './components/DepartmentsSection';
import { DoctorsSection } from './components/DoctorsSection';
import { SymptomChecker } from './components/SymptomChecker';
import { HealthPackages } from './components/HealthPackages';
import { FacilitiesSection } from './components/FacilitiesSection';
import { InsuranceSection } from './components/InsuranceSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { AppointmentBookingModal } from './components/AppointmentBookingModal';
import { ManageAppointmentModal } from './components/ManageAppointmentModal';
import { AmbulanceRequestModal } from './components/AmbulanceRequestModal';
import { INITIAL_BOOKINGS, DOCTORS, DEPARTMENTS, HOSPITAL_INFO } from './data/hospitalData';
import { HealthPackage, PatientAppointment } from './types/hospital';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import EmergencyIcon from '@mui/icons-material/Emergency';

export default function App() {
  // Appointment history state
  const [appointments, setAppointments] = useState<PatientAppointment[]>(INITIAL_BOOKINGS);

  // Modal open states
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [isAmbulanceModalOpen, setIsAmbulanceModalOpen] = useState(false);

  // Selected booking parameters
  const [bookingDeptId, setBookingDeptId] = useState<string | undefined>(undefined);
  const [bookingDoctorId, setBookingDoctorId] = useState<string | undefined>(undefined);
  const [bookingDate, setBookingDate] = useState<string | undefined>(undefined);
  const [bookingConsultMode, setBookingConsultMode] = useState<'In-Hospital OPD' | 'Video Consultation'>('In-Hospital OPD');

  // Trigger Booking Modal with optional preselection
  const handleOpenBooking = (
    deptId?: string,
    docId?: string,
    date?: string,
    consultMode?: 'In-Hospital OPD' | 'Video Consultation'
  ) => {
    setBookingDeptId(deptId);
    setBookingDoctorId(docId);
    if (date) setBookingDate(date);
    if (consultMode) setBookingConsultMode(consultMode);
    setIsBookingModalOpen(true);
  };

  // When a doctor is selected from doctor list or slot pill
  const handleBookDoctor = (doctorId: string, selectedSlot?: string) => {
    const doc = DOCTORS.find((d) => d.id === doctorId);
    if (doc) {
      handleOpenBooking(doc.specialtyId, doc.id);
    } else {
      handleOpenBooking(undefined, doctorId);
    }
  };

  // When a department is selected from the departments list
  const handleSelectDepartment = (deptId: string) => {
    const doc = DOCTORS.find((d) => d.specialtyId === deptId);
    handleOpenBooking(deptId, doc ? doc.id : undefined);
  };

  // When a health checkup package is chosen
  const handleBookPackage = (pkg: HealthPackage) => {
    // Route to General Medicine or relevant department
    const doc = DOCTORS[0];
    handleOpenBooking('general-medicine', doc.id);
  };

  // Success handler for new booking
  const handleBookingSuccess = (newAppointment: PatientAppointment) => {
    setAppointments((prev) => [newAppointment, ...prev]);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-teal-700 selection:text-white pb-16 md:pb-0">
      {/* Header */}
      <Header
        onOpenBooking={() => handleOpenBooking()}
        onOpenManageBooking={() => setIsManageModalOpen(true)}
        onOpenAmbulance={() => setIsAmbulanceModalOpen(true)}
      />

      {/* Hero with dynamic appointment booking widget */}
      <Hero
        onOpenBooking={handleOpenBooking}
        onOpenAmbulance={() => setIsAmbulanceModalOpen(true)}
      />

      {/* 24x7 Emergency Action Banner */}
      <EmergencyBanner
        onOpenAmbulance={() => setIsAmbulanceModalOpen(true)}
      />

      {/* Clinical Departments & Specialties */}
      <DepartmentsSection
        onSelectDepartmentToBook={handleSelectDepartment}
      />

      {/* Specialist Doctors Directory with live slot booking */}
      <DoctorsSection
        onBookDoctor={handleBookDoctor}
      />

      {/* Smart Symptom Triage Helper ("Which Doctor Should I See?") */}
      <SymptomChecker
        onRouteToBooking={handleSelectDepartment}
      />

      {/* Health Checkup Packages */}
      <HealthPackages
        onBookPackage={handleBookPackage}
      />

      {/* Advanced Facilities & ICU Infrastructure */}
      <FacilitiesSection />

      {/* Cashless Insurance & Aarogyasri Empanelment */}
      <InsuranceSection />

      {/* Patient Reviews & Ratings */}
      <ReviewsSection />

      {/* Location, Google Map & Visiting Hours */}
      <LocationSection />

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenManageBooking={() => setIsManageModalOpen(true)}
      />

      {/* Sticky Mobile Floating Action Bar for rapid emergency / appointment booking */}
      <div className="md:hidden fixed bottom-2.5 left-2.5 right-2.5 z-40 flex gap-2">
        <a
          href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
          className="flex-1 bg-rose-700 hover:bg-rose-800 text-white font-bold py-3 px-2 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-xl border border-rose-600/80 active:scale-98 transition-transform"
          id="mobile-sticky-emergency"
        >
          <EmergencyIcon sx={{ fontSize: 18 }} className="animate-pulse shrink-0" />
          <span className="truncate">24/7 Emergency</span>
        </a>

        <button
          onClick={() => handleOpenBooking()}
          className="flex-1 bg-teal-700 hover:bg-teal-800 text-white font-bold py-3 px-2 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-xl border border-teal-600/80 active:scale-98 transition-transform cursor-pointer"
          id="mobile-sticky-book"
        >
          <CalendarMonthIcon sx={{ fontSize: 18 }} className="shrink-0" />
          <span className="truncate">Book OPD Visit</span>
        </button>
      </div>

      {/* Modals */}
      <AppointmentBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialDeptId={bookingDeptId}
        initialDoctorId={bookingDoctorId}
        initialDate={bookingDate}
        initialConsultationType={bookingConsultMode}
        onBookingSuccess={handleBookingSuccess}
      />

      <ManageAppointmentModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        appointments={appointments}
        onUpdateAppointments={setAppointments}
      />

      <AmbulanceRequestModal
        isOpen={isAmbulanceModalOpen}
        onClose={() => setIsAmbulanceModalOpen(false)}
      />
    </div>
  );
}
