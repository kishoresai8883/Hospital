export interface Doctor {
  id: string;
  name: string;
  specialtyId: string;
  specialtyName: string;
  qualification: string;
  experience: number; // in years
  rating: number;
  reviewCount: number;
  consultationFee: number;
  languages: string[];
  opdTimings: string;
  availableDays: string[];
  image: string;
  about: string;
  roomNo: string;
  nextAvailable: string;
  availableSlots: string[];
}

export interface Department {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  color: string;
  keyServices: string[];
  headDoctor: string;
  opdHours: string;
  emergencyAvailable: boolean;
  commonSymptoms: string[];
}

export interface HealthPackage {
  id: string;
  title: string;
  tagline: string;
  category: 'Popular' | 'Senior' | 'Women' | 'Cardiac' | 'Comprehensive';
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  testsCount: number;
  fastingRequired: boolean;
  turnaroundTime: string;
  popularFor: string;
  includedParameters: string[];
  highlights: string[];
}

export interface PatientAppointment {
  appointmentId: string;
  tokenNumber: number;
  doctor: Doctor;
  departmentName: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female' | 'Other';
  patientPhone: string;
  patientEmail: string;
  appointmentDate: string;
  appointmentTime: string;
  consultationType: 'In-Hospital OPD' | 'Video Consultation';
  symptoms: string;
  paymentMode: 'Pay at Hospital' | 'UPI / Online' | 'Insurance / TPA';
  bookingTimestamp: string;
  status: 'Confirmed' | 'Completed' | 'Rescheduled' | 'Cancelled';
}

export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  doctorName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  location: string;
}

export interface EmergencyFacility {
  id: string;
  name: string;
  description: string;
  icon: string;
  stat: string;
  badge: string;
}
