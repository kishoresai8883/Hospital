import { Department, Doctor, HealthPackage, Testimonial, PatientAppointment } from '../types/hospital';

export const HOSPITAL_INFO = {
  name: 'Lakshmi Hospital & Multi-Speciality Care',
  tagline: 'Compassionate Care, Advanced Clinical Excellence',
  foundedYear: 1988,
  emergencyPhone: '+91 40 2724 5566',
  tollFree: '1800-425-5566',
  ambulanceHelpline: '+91 98480 23456',
  receptionPhone: '+91 40 2724 8899',
  email: 'care@lakshmihospital.org',
  opdHours: '8:00 AM - 9:00 PM (Monday to Saturday), 9:00 AM - 2:00 PM (Sunday)',
  emergencyHours: '24 Hours Open (365 Days)',
  address: {
    street: 'Plot No. 12-1-84, Main Road, Near Anand Bagh X Road / Rukminipuri Junction',
    locality: 'Malkajgiri - Rukminipuri - Safilguda Corridor',
    city: 'Secunderabad / Hyderabad',
    state: 'Telangana',
    pincode: '500047',
    landmark: 'Opposite State Bank of India, 400m from Safilguda MMTS Station',
    mapCoordinates: { lat: 17.4474, lng: 78.5385 },
  },
  stats: [
    { label: 'Years of Service', value: '36+' },
    { label: 'Happy Patients Treated', value: '250,000+' },
    { label: 'Expert Doctors & Surgeons', value: '45+' },
    { label: 'ICU & Emergency Beds', value: '30+' },
    { label: 'Patient Satisfaction', value: '98.6%' },
  ],
  accreditations: [
    'NABH Accredited Hospital',
    'ISO 9001:2015 Certified',
    'NABL Accredited Diagnostics Laboratory',
    'State Blood Bank Licensed Unit',
    'Approved for Telangana Govt Aarogyasri / EHS',
  ]
};

export const DEPARTMENTS: Department[] = [
  {
    id: 'general-medicine',
    name: 'General Medicine & Diabetology',
    shortDesc: 'Comprehensive care for chronic lifestyle illnesses, infectious fevers, diabetes, hypertension, and routine adult health management.',
    fullDesc: 'Our Internal Medicine department provides primary and tertiary medical evaluation for acute and chronic conditions, led by seasoned physicians. We offer specialized clinics for diabetes management, geriatric care, infectious diseases, and post-viral recovery.',
    iconName: 'Medication',
    color: 'emerald',
    keyServices: ['Diabetic Foot & Glycemic Control', 'Hypertension & Lipid Clinics', 'Fever & Infectious Disease ICU', 'Geriatric & Preventive Care', 'Adult Vaccinations'],
    headDoctor: 'Dr. V. Lakshmi Narayana, MD',
    opdHours: '8:30 AM - 8:00 PM',
    emergencyAvailable: true,
    commonSymptoms: ['High Fever & Chills', 'Uncontrolled Blood Sugar', 'Persistent Fatigue', 'Unexplained Weight Loss', 'Chronic Cough & Weakness']
  },
  {
    id: 'cardiology',
    name: 'Cardiology & Cardiac Care',
    shortDesc: '24/7 cardiac emergency, digital Cath Lab, ECG, 2D Echo, TMT, and specialized preventive heart disease clinics.',
    fullDesc: 'Dedicated to world-class cardiovascular health, our cardiology team handles acute myocardial infarction (heart attack) emergencies, pacemaker implants, post-angioplasty care, and preventative hypertension screenings.',
    iconName: 'Favorite',
    color: 'rose',
    keyServices: ['24x7 Primary Angioplasty', '2D Echocardiography & Color Doppler', 'TMT & Holter Monitoring', 'Cardiac ICU (CCU)', 'Heart Failure Clinic'],
    headDoctor: 'Dr. K. Srinivas Rao, MD, DM (Cardio)',
    opdHours: '9:00 AM - 6:00 PM',
    emergencyAvailable: true,
    commonSymptoms: ['Chest Pain / Angina', 'Shortness of Breath', 'Palpitations & Rapid Heartbeat', 'Dizziness or Fainting', 'Swelling in Legs']
  },
  {
    id: 'orthopaedics',
    name: 'Orthopaedics & Joint Replacement',
    shortDesc: 'Advanced arthroscopy, total knee/hip replacements, fracture trauma care, spine disorder management, and sports rehabilitation.',
    fullDesc: 'State-of-the-art modular orthopaedic operation theatres with laminar airflow. We specialize in minimally invasive joint surgeries, trauma care for road traffic accidents, arthritis pain management, and pediatric orthopaedics.',
    iconName: 'AccessibilityNew',
    color: 'amber',
    keyServices: ['Total Knee & Hip Replacement', 'Arthroscopic Ligament Reconstruction', '24x7 Complex Trauma & Fracture Unit', 'Spine & Disc Decompression', 'Physiotherapy & Sports Rehab'],
    headDoctor: 'Dr. P. Rajeshwar Reddy, MS (Ortho), DNB',
    opdHours: '9:30 AM - 7:30 PM',
    emergencyAvailable: true,
    commonSymptoms: ['Severe Knee / Joint Pain', 'Bone Fracture / Trauma', 'Back & Neck Spondylosis', 'Shoulder Stiffness / Frozen Shoulder', 'Difficulty Walking']
  },
  {
    id: 'gynaecology',
    name: 'Obstetrics & Gynaecology',
    shortDesc: 'Painless normal deliveries, high-risk pregnancy monitoring, laparoscopic surgeries, fertility counseling, and PCOS care.',
    fullDesc: 'Holistic care for women of all ages. From pre-conception counseling, painless labor suites, and emergency caesareans to advanced gynecological laparoscopy, hysterectomy, and menopause support.',
    iconName: 'PregnantWoman',
    color: 'pink',
    keyServices: ['LDR Delivery Suites (Labor-Delivery-Recovery)', 'High-Risk Pregnancy Unit', 'Laparoscopic Hysterectomy & Fibroid Removal', 'Infertility Evaluation & PCOS Clinic', 'Cervical & Breast Cancer Screening'],
    headDoctor: 'Dr. G. Lakshmi Prasanna, MD (OBG)',
    opdHours: '9:00 AM - 7:00 PM',
    emergencyAvailable: true,
    commonSymptoms: ['Pregnancy Antenatal Care', 'Irregular / Heavy Menstruation', 'Pelvic Pain & Fibroids', 'PCOS / Infertility Issues', 'Menopause Symptoms']
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics & Neonatology (NICU)',
    shortDesc: 'Specialized newborn intensive care (NICU), pediatric emergencies, child vaccination schedule, growth & nutrition clinics.',
    fullDesc: 'Led by compassionate pediatricians, offering level-III Neonatal Intensive Care for premature newborns, emergency pediatric trauma care, well-baby vaccination schedules, and asthma/allergy management for kids.',
    iconName: 'ChildCare',
    color: 'sky',
    keyServices: ['Level III Neonatal ICU (NICU)', 'Pediatric Emergency & PICU', 'Comprehensive Vaccination Hub', 'Growth, Milestones & Nutrition Clinic', 'Pediatric Asthma & Allergy Care'],
    headDoctor: 'Dr. M. Sravan Kumar, DCH, DNB (Paed)',
    opdHours: '8:30 AM - 8:30 PM',
    emergencyAvailable: true,
    commonSymptoms: ['Childhood Fever & Vomiting', 'Newborn Jaundice / Low Birth Weight', 'Breathing Distress in Kids', 'Delayed Milestones', 'Routine Immunization']
  },
  {
    id: 'neurology',
    name: 'Neurology & Stroke Care',
    shortDesc: 'Comprehensive care for brain stroke, epilepsy/seizures, migraines, Parkinson’s, neuro-rehab, and nerve disorders.',
    fullDesc: 'Equipped with rapid neuro-imaging and a dedicated stroke thrombolysis team. We provide diagnostic EEG, ENMG, and rehabilitation therapies for neuro-muscular conditions.',
    iconName: 'Psychology',
    color: 'indigo',
    keyServices: ['Rapid Stroke Thrombolysis Unit', 'Epilepsy & Seizure Clinic', 'Migraine & Chronic Headache Management', 'Parkinson’s & Movement Disorders', 'Neuro-Physiotherapy'],
    headDoctor: 'Dr. C. Harish Chandra, MD, DM (Neuro)',
    opdHours: '10:00 AM - 5:00 PM',
    emergencyAvailable: true,
    commonSymptoms: ['Sudden Facial Droop / Weakness', 'Severe Chronic Headaches', 'Seizures / Fits', 'Tremors & Unsteady Gait', 'Numbness / Tingling in Limbs']
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology & Hepatology',
    shortDesc: 'Video upper GI endoscopy, colonoscopy, liver disease management, jaundice, IBS, acidity, and therapeutic interventions.',
    fullDesc: 'Modern endoscopy suite for diagnostic and therapeutic procedures. Expertise in managing fatty liver, cirrhosis, gastrointestinal bleeding, acid peptic diseases, and gallstones.',
    iconName: 'LocalHospital',
    color: 'cyan',
    keyServices: ['Diagnostic & Therapeutic Endoscopy', 'Colonoscopy & Polypectomy', 'Fatty Liver & Hepatitis Clinic', 'Pancreatitis & Gallstone Care', 'Acid Reflux & IBS Management'],
    headDoctor: 'Dr. S. Venkat Raman, MD, DM (Gastro)',
    opdHours: '10:00 AM - 6:00 PM',
    emergencyAvailable: true,
    commonSymptoms: ['Severe Acidity & Heartburn', 'Abdominal Pain & Bloating', 'Blood in Vomit / Stool', 'Yellowing of Eyes (Jaundice)', 'Chronic Diarrhea / Constipation']
  },
  {
    id: 'nephrology',
    name: 'Nephrology & 24/7 Dialysis',
    shortDesc: 'State-of-the-art hemodialysis center, kidney stone management, CKD care, and critical care nephrology.',
    fullDesc: 'Our dialysis unit operates 24/7 with strict infection control protocols. We provide specialized care for acute kidney injury, chronic kidney disease (CKD), proteinuria, and electrolyte imbalances.',
    iconName: 'Biotech',
    color: 'teal',
    keyServices: ['24x7 Hemodialysis Unit', 'CRRT for ICU Patients', 'Kidney Stone & UTI Treatment', 'Chronic Kidney Disease (CKD) Care', 'AV Fistula Care & Catheter Insertion'],
    headDoctor: 'Dr. R. Anitha Devi, MD, DNB (Nephro)',
    opdHours: '9:00 AM - 5:00 PM',
    emergencyAvailable: true,
    commonSymptoms: ['Swelling in Face / Feet', 'Decreased Urine Output', 'Severe Flank / Kidney Pain', 'High Blood Urea / Creatinine', 'Recurrent UTIs']
  },
  {
    id: 'ent-pulmonology',
    name: 'Pulmonology & ENT',
    shortDesc: 'Asthma, allergy, COPD, sleep apnea, sinus endoscopic surgeries, hearing assessments, and throat disorders.',
    fullDesc: 'Combined chest medicine and ENT services providing spirometry (PFT), bronchoscopy, allergy skin tests, and micro-ear/endoscopic sinus surgery.',
    iconName: 'Air',
    color: 'violet',
    keyServices: ['Pulmonary Function Testing (PFT)', 'Allergy & Bronchial Asthma Clinic', 'COPD & Post-COVID Lung Care', 'Endoscopic Sinus Surgery (FESS)', 'Tympanoplasty & Hearing Tests'],
    headDoctor: 'Dr. T. Naveen Reddy, MS (ENT), DLO',
    opdHours: '9:30 AM - 6:30 PM',
    emergencyAvailable: false,
    commonSymptoms: ['Chronic Wheezing & Breathlessness', 'Frequent Sinus Headaches', 'Ear Pain / Discharge / Hearing Loss', 'Persistent Sore Throat', 'Loud Snoring & Sleep Issues']
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-lakshmi-narayana',
    name: 'Dr. V. Lakshmi Narayana',
    specialtyId: 'general-medicine',
    specialtyName: 'General Medicine & Diabetology',
    qualification: 'MBBS, MD (Internal Medicine), FICP',
    experience: 24,
    rating: 4.9,
    reviewCount: 380,
    consultationFee: 400,
    languages: ['Telugu', 'English', 'Hindi'],
    opdTimings: '9:00 AM - 1:30 PM, 5:30 PM - 8:30 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80',
    about: 'Senior Consultant Physician with over 24 years of expertise in difficult-to-treat diabetes, infectious fevers (Dengue, Typhoid), and geriatric multisystem ailments.',
    roomNo: 'OPD Room 102 (1st Floor)',
    nextAvailable: 'Today at 10:30 AM',
    availableSlots: ['09:30 AM', '10:15 AM', '11:00 AM', '11:45 AM', '05:30 PM', '06:15 PM', '07:00 PM', '07:45 PM']
  },
  {
    id: 'dr-lakshmi-prasanna',
    name: 'Dr. G. Lakshmi Prasanna',
    specialtyId: 'gynaecology',
    specialtyName: 'Obstetrics & Gynaecology',
    qualification: 'MBBS, MS (OBG), FMAS (Laparoscopy)',
    experience: 18,
    rating: 4.9,
    reviewCount: 420,
    consultationFee: 500,
    languages: ['Telugu', 'English', 'Hindi'],
    opdTimings: '10:00 AM - 2:00 PM, 6:00 PM - 8:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    image: 'https://images.unsplash.com/photo-1594824813589-913a0c5c4cb8?w=500&auto=format&fit=crop&q=80',
    about: 'Renowned Obstetrician and Laparoscopic Gynecologist specializing in painless normal delivery, high-risk pregnancies, PCOS management, and laparoscopic ovarian cystectomies.',
    roomNo: 'Women Care Suite 201 (2nd Floor)',
    nextAvailable: 'Today at 11:15 AM',
    availableSlots: ['10:00 AM', '10:45 AM', '11:30 AM', '12:15 PM', '06:00 PM', '06:45 PM', '07:30 PM']
  },
  {
    id: 'dr-srinivas-rao',
    name: 'Dr. K. Srinivas Rao',
    specialtyId: 'cardiology',
    specialtyName: 'Cardiology & Interventional Cardiology',
    qualification: 'MBBS, MD (Gen Med), DM (Cardiology), FACC',
    experience: 20,
    rating: 4.8,
    reviewCount: 290,
    consultationFee: 600,
    languages: ['Telugu', 'English', 'Hindi'],
    opdTimings: '10:00 AM - 1:00 PM, 4:00 PM - 7:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&auto=format&fit=crop&q=80',
    about: 'Chief Cardiologist with extensive fellowship in coronary angiograms, primary stenting, hypertension therapy, and heart failure management.',
    roomNo: 'Heart Clinic Room 108 (1st Floor)',
    nextAvailable: 'Today at 12:00 PM',
    availableSlots: ['10:00 AM', '10:40 AM', '11:20 AM', '12:00 PM', '04:30 PM', '05:15 PM', '06:00 PM']
  },
  {
    id: 'dr-rajeshwar-reddy',
    name: 'Dr. P. Rajeshwar Reddy',
    specialtyId: 'orthopaedics',
    specialtyName: 'Orthopaedics & Joint Surgery',
    qualification: 'MBBS, MS (Ortho), Fellowship in Joint Replacement (UK)',
    experience: 17,
    rating: 4.9,
    reviewCount: 310,
    consultationFee: 500,
    languages: ['Telugu', 'English'],
    opdTimings: '9:30 AM - 1:00 PM, 5:00 PM - 7:30 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=80',
    about: 'Master Orthopaedic Surgeon known for robotic-assisted knee and hip arthroplasty, complex trauma fracture fixation, and knee meniscus repairs.',
    roomNo: 'Bone & Joint Clinic 105 (1st Floor)',
    nextAvailable: 'Tomorrow at 09:30 AM',
    availableSlots: ['09:30 AM', '10:15 AM', '11:00 AM', '12:00 PM', '05:00 PM', '05:45 PM', '06:30 PM']
  },
  {
    id: 'dr-sravan-kumar',
    name: 'Dr. M. Sravan Kumar',
    specialtyId: 'paediatrics',
    specialtyName: 'Paediatrics & Child Health',
    qualification: 'MBBS, DCH, DNB (Paediatrics)',
    experience: 12,
    rating: 4.8,
    reviewCount: 260,
    consultationFee: 400,
    languages: ['Telugu', 'English', 'Hindi'],
    opdTimings: '9:00 AM - 1:00 PM, 4:30 PM - 8:30 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun (Morning)'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80',
    about: 'Friendly pediatrician known for gentle child vaccinations, newborn growth monitoring, childhood allergies, and round-the-clock pediatric triage.',
    roomNo: 'Child Care Clinic 110 (1st Floor)',
    nextAvailable: 'Today at 04:30 PM',
    availableSlots: ['09:30 AM', '10:30 AM', '11:30 AM', '04:30 PM', '05:30 PM', '06:30 PM', '07:30 PM']
  },
  {
    id: 'dr-harish-chandra',
    name: 'Dr. C. Harish Chandra',
    specialtyId: 'neurology',
    specialtyName: 'Neurology & Neurophysiology',
    qualification: 'MBBS, MD (Medicine), DM (Neurology)',
    experience: 15,
    rating: 4.8,
    reviewCount: 195,
    consultationFee: 650,
    languages: ['Telugu', 'English', 'Hindi'],
    opdTimings: '10:30 AM - 2:30 PM, 5:00 PM - 7:00 PM',
    availableDays: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat'],
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&auto=format&fit=crop&q=80',
    about: 'Consultant Neurologist specializing in acute stroke thrombolysis, refractory seizures, neuropathies, Parkinson’s disease, and vertigo disorders.',
    roomNo: 'Neuro Wing 204 (2nd Floor)',
    nextAvailable: 'Today at 11:45 AM',
    availableSlots: ['10:30 AM', '11:15 AM', '12:00 PM', '05:00 PM', '05:45 PM', '06:30 PM']
  },
  {
    id: 'dr-venkat-raman',
    name: 'Dr. S. Venkat Raman',
    specialtyId: 'gastroenterology',
    specialtyName: 'Medical Gastroenterology & Liver',
    qualification: 'MBBS, MD, DM (Gastroenterology)',
    experience: 14,
    rating: 4.9,
    reviewCount: 220,
    consultationFee: 550,
    languages: ['Telugu', 'English', 'Hindi'],
    opdTimings: '10:00 AM - 2:00 PM, 5:00 PM - 7:00 PM',
    availableDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    image: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=500&auto=format&fit=crop&q=80',
    about: 'Senior Gastroenterologist adept at painless endoscopic interventions, fatty liver disease, GERD, and inflammatory bowel syndrome.',
    roomNo: 'Endoscopy Clinic 115 (1st Floor)',
    nextAvailable: 'Tomorrow at 10:00 AM',
    availableSlots: ['10:00 AM', '10:45 AM', '11:30 AM', '12:15 PM', '05:00 PM', '05:45 PM']
  },
  {
    id: 'dr-anitha-devi',
    name: 'Dr. R. Anitha Devi',
    specialtyId: 'nephrology',
    specialtyName: 'Nephrology & Renal Medicine',
    qualification: 'MBBS, MD, DNB (Nephrology)',
    experience: 16,
    rating: 4.8,
    reviewCount: 180,
    consultationFee: 500,
    languages: ['Telugu', 'English', 'Hindi'],
    opdTimings: '9:30 AM - 1:30 PM, 4:00 PM - 6:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri', 'Sat'],
    image: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=500&auto=format&fit=crop&q=80',
    about: 'Renal specialist leading our 24/7 Dialysis unit, chronic kidney care programs, hypertensive renal diseases, and metabolic stone workups.',
    roomNo: 'Dialysis Center 104 (Ground Floor)',
    nextAvailable: 'Today at 04:00 PM',
    availableSlots: ['09:30 AM', '10:15 AM', '11:00 AM', '04:00 PM', '04:45 PM', '05:30 PM']
  }
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'master-health-checkup',
    title: 'Lakshmi Master Health Package',
    tagline: 'Complete whole-body evaluation for adults above 25 years',
    category: 'Popular',
    originalPrice: 4200,
    discountedPrice: 1999,
    discountPercent: 52,
    testsCount: 68,
    fastingRequired: true,
    turnaroundTime: 'Same Day Report (by 5:00 PM)',
    popularFor: 'Annual health routine, preventive screenings',
    includedParameters: [
      'Complete Blood Picture (CBP / CBC with ESR)',
      'Fasting & Post-Prandial Blood Sugar (FBS & PPBS)',
      'HbA1c (Glycosylated Hemoglobin 3-Month Average)',
      'Complete Lipid Profile (Total Cholesterol, HDL, LDL, VLDL, Triglycerides)',
      'Liver Function Test (LFT - SGOT, SGPT, Bilirubin, Proteins)',
      'Kidney Function Test (KFT - Serum Creatinine, Blood Urea, Uric Acid)',
      'Thyroid Profile (TSH)',
      '12-Lead Digital ECG',
      'Chest X-Ray (PA View)',
      'Complete Urine Examination (CUE)',
      'Physician Consultation & Diet Counseling'
    ],
    highlights: ['Includes Free Physician Consultation', 'Complimentary Healthy Breakfast', 'Digital Report on WhatsApp & Portal']
  },
  {
    id: 'executive-cardiac-package',
    title: 'Advanced Healthy Heart Package',
    tagline: 'Specialized cardiovascular risk assessment & preventive care',
    category: 'Cardiac',
    originalPrice: 5800,
    discountedPrice: 2899,
    discountPercent: 50,
    testsCount: 45,
    fastingRequired: true,
    turnaroundTime: 'Within 4 Hours',
    popularFor: 'Individuals with chest heaviness, family history of heart attack, high BP or stress',
    includedParameters: [
      '2D Echocardiography with Color Doppler',
      'Treadmill Stress Test (TMT) / Stress ECG',
      'High-Sensitivity C-Reactive Protein (hs-CRP)',
      'Extended Lipid Profile & Atherogenic Ratios',
      'Serum Homocysteine & Electrolytes',
      'Blood Sugar & HbA1c',
      'Kidney Function Test & Urine Microalbumin',
      'Senior Cardiologist Clinical Review & Risk Score'
    ],
    highlights: ['Conducted on Advanced GE Vivid Echo Machine', 'Reviewed by Senior Interventional Cardiologist']
  },
  {
    id: 'women-wellness-package',
    title: 'Lakshmi Women’s Wellness & Cancer Shield',
    tagline: 'Customized hormonal, bone, and reproductive screening for women',
    category: 'Women',
    originalPrice: 4900,
    discountedPrice: 2399,
    discountPercent: 51,
    testsCount: 52,
    fastingRequired: true,
    turnaroundTime: 'Same Day Report',
    popularFor: 'PCOS, thyroid issues, anemia, breast & cervical screening, menopause care',
    includedParameters: [
      'Pelvic Ultrasound (USG Pelvis / Abdomen)',
      'Pap Smear (Cervical Cancer Screening)',
      'Complete Thyroid Profile (T3, T4, TSH)',
      'Serum Vitamin D3 & Vitamin B12 Levels',
      'Serum Calcium & Iron Studies (Ferritin, TIBC)',
      'Complete Blood Count & Urine Routine',
      'Breast Clinical Examination & Ultrasound',
      'Consultation with Senior Lady Gynecologist'
    ],
    highlights: ['Handled by Lady Doctors & Technicians', 'Private & Comfortable Lounge']
  },
  {
    id: 'senior-citizen-comprehensive',
    title: 'Golden Age Senior Citizen Care',
    tagline: 'Comprehensive geriatric care for seniors above 55 years',
    category: 'Senior',
    originalPrice: 6500,
    discountedPrice: 2999,
    discountPercent: 54,
    testsCount: 75,
    fastingRequired: true,
    turnaroundTime: 'Same Day Report',
    popularFor: 'Joint stiffness, BP/Sugar monitoring, kidney health, prostate & vision check',
    includedParameters: [
      'Total Body Profile (CBC, LFT, KFT, Lipid Profile)',
      'HbA1c & Blood Sugar Evaluation',
      'Serum Electrolytes (Sodium, Potassium, Chloride)',
      'Serum PSA (Prostate Screening for Men) / USG Pelvis (Women)',
      'Bone Mineral Density Screening & Vitamin D3',
      'ECG & Chest X-Ray',
      'Urine Routine & Microscopic',
      'Geriatric Physician & Orthopaedic Consultation'
    ],
    highlights: ['Priority Fast-Track Queue for Seniors', 'Wheelchair Assistance Available']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'K. Ramana Murthy (62 yrs)',
    treatment: 'Emergency Angioplasty & CCU Care',
    doctorName: 'Dr. K. Srinivas Rao',
    rating: 5,
    date: '2 weeks ago',
    comment: 'My father experienced sudden acute chest pain at midnight in Malkajgiri. Lakshmi Hospital’s 24/7 casualty responded within seconds. Dr. Srinivas Rao performed primary stenting smoothly. The care, nursing kindness, and transparent billing saved our father’s life. Immense gratitude!',
    verified: true,
    location: 'Rukminipuri, Secunderabad'
  },
  {
    id: 't2',
    patientName: 'Sunitha & Rajesh K.',
    treatment: 'Normal Delivery & Newborn Care',
    doctorName: 'Dr. G. Lakshmi Prasanna',
    rating: 5,
    date: '1 month ago',
    comment: 'Delivered our baby girl here. Dr. Lakshmi Prasanna madam is so reassuring and patient. She promoted normal delivery with utmost care. The labor suites were spotless and NICU pediatric team took great care of our baby. Highly recommend to all expectant mothers.',
    verified: true,
    location: 'Safilguda, Secunderabad'
  },
  {
    id: 't3',
    patientName: 'M. Venkat Reddy (58 yrs)',
    treatment: 'Total Knee Replacement Surgery',
    doctorName: 'Dr. P. Rajeshwar Reddy',
    rating: 5,
    date: '3 weeks ago',
    comment: 'I was unable to walk for 2 years due to severe osteoarthritis. Dr. Rajeshwar Reddy did robotic knee surgery. I started walking with a walker on Day 2 itself! Hospital handled my Star Health cashless insurance within 2 hours without any hassle.',
    verified: true,
    location: 'Anand Bagh, Hyderabad'
  },
  {
    id: 't4',
    patientName: 'Pooja Agarwal',
    treatment: 'Severe Dengue with Low Platelets Treatment',
    doctorName: 'Dr. V. Lakshmi Narayana',
    rating: 5,
    date: 'Last month',
    comment: 'Was admitted with severe dengue fever when platelets dropped to 22,000. Dr. Lakshmi Narayana and the ICU medical team monitored me around the clock. Within 4 days my count rose and I recovered fully. Very hygienic hospital with caring staff.',
    verified: true,
    location: 'Malkajgiri, Secunderabad'
  }
];

export const INSURANCE_PROVIDERS = [
  { name: 'Star Health Insurance', type: 'Private' },
  { name: 'HDFC ERGO Health', type: 'Private' },
  { name: 'ICICI Lombard', type: 'Private' },
  { name: 'Care Health Insurance', type: 'Private' },
  { name: 'Niva Bupa Health', type: 'Private' },
  { name: 'Tata AIG', type: 'Private' },
  { name: 'Bajaj Allianz', type: 'Private' },
  { name: 'Aditya Birla Health', type: 'Private' },
  { name: 'Medi Assist TPA', type: 'TPA' },
  { name: 'Paramount TPA', type: 'TPA' },
  { name: 'Heritage Health TPA', type: 'TPA' },
  { name: 'MDIndia Healthcare TPA', type: 'TPA' },
  { name: 'Telangana Aarogyasri Scheme', type: 'Govt' },
  { name: 'Telangana Employees Health Scheme (EHS)', type: 'Govt' },
  { name: 'CGHS / ECHS / ESIC Empanelled', type: 'Govt' },
];

export const FACILITIES = [
  {
    title: '24x7 Emergency & Trauma Care',
    desc: 'Equipped with resuscitation bays, advanced ventilators, defibrillators, crash carts, and dedicated trauma surgeons available round the clock.',
    icon: 'Emergency',
    badge: '24/7 Ready'
  },
  {
    title: 'Advanced Intensive Care Unit (ICU / CCU / NICU)',
    desc: '30-bed state-of-the-art critical care unit with multi-para monitors, isolation rooms, continuous arterial blood gas analysis, and 1:1 nurse-to-patient ratio.',
    icon: 'Healing',
    badge: 'Level III ICU'
  },
  {
    title: 'Modular Operation Theatres with Laminar Flow',
    desc: 'Infection-free HEPA filtered surgical suites equipped for joint replacements, laparoscopic procedures, neuro, and emergency abdominal surgeries.',
    icon: 'MedicalServices',
    badge: 'Zero Infection OT'
  },
  {
    title: '24/7 In-House Diagnostics & Radiology',
    desc: '128-Slice CT Scan, High-Resolution 2D/3D Ultrasound with Doppler, Digital X-Ray, automated biochemistry, and pathology analyzer.',
    icon: 'Biotech',
    badge: 'NABL Standard'
  },
  {
    title: '24x7 In-House Pharmacy',
    desc: 'Fully stocked hospital pharmacy providing 100% genuine life-saving drugs, surgical consumables, vaccines, and home delivery support in Malkajgiri area.',
    icon: 'LocalPharmacy',
    badge: '24x7 Open'
  },
  {
    title: 'Dedicated Cashless TPA & Insurance Desk',
    desc: 'Seamless cashless pre-authorization desk with all leading TPAs, private insurers, and Telangana government employee health schemes (EHS / Aarogyasri).',
    icon: 'AccountBalance',
    badge: 'Fast Pre-Auth'
  }
];

export const SYMPTOM_TRIAGE_DATA = [
  {
    id: 'fever',
    label: 'High Fever / Body Ache / Dengue / Typhoid',
    suggestedSpecialty: 'general-medicine',
    doctorName: 'Dr. V. Lakshmi Narayana',
    urgency: 'Medium',
    quickTip: 'Stay hydrated, check temperature every 4 hours, and avoid self-medicating antibiotics.'
  },
  {
    id: 'chest-pain',
    label: 'Chest Heaviness / Left Arm Pain / Shortness of Breath',
    suggestedSpecialty: 'cardiology',
    doctorName: 'Dr. K. Srinivas Rao',
    urgency: 'High (Emergency Alert)',
    quickTip: 'Do not ignore chest discomfort. Reach our 24/7 Emergency Casualty immediately or call our ambulance.'
  },
  {
    id: 'knee-pain',
    label: 'Severe Knee / Joint Pain / Fracture / Spine Stiffness',
    suggestedSpecialty: 'orthopaedics',
    doctorName: 'Dr. P. Rajeshwar Reddy',
    urgency: 'Routine / Urgent for fractures',
    quickTip: 'Avoid weight-bearing if severe swelling or fracture is suspected; apply cold ice pack for acute injuries.'
  },
  {
    id: 'pregnancy-women',
    label: 'Pregnancy Antenatal Check / Period Irregularity / PCOS',
    suggestedSpecialty: 'gynaecology',
    doctorName: 'Dr. G. Lakshmi Prasanna',
    urgency: 'Routine',
    quickTip: 'Bring previous ultrasound scan reports and prescription history for your consultation.'
  },
  {
    id: 'child-fever',
    label: 'Child Fever / Vomiting / Baby Vaccination / Cold',
    suggestedSpecialty: 'paediatrics',
    doctorName: 'Dr. M. Sravan Kumar',
    urgency: 'Medium',
    quickTip: 'Keep child calm, give oral rehydration solution (ORS) if vomiting, and consult pediatrician promptly.'
  },
  {
    id: 'headache-seizure',
    label: 'Severe Migraine / Seizure / Limb Weakness / Dizziness',
    suggestedSpecialty: 'neurology',
    doctorName: 'Dr. C. Harish Chandra',
    urgency: 'High if sudden onset weakness',
    quickTip: 'Sudden weakness on one side of body is a FAST stroke emergency — reach casualty within the golden 3 hours.'
  },
  {
    id: 'stomach-acidity',
    label: 'Severe Stomach Ache / Blood in Stool / Jaundice / Gas',
    suggestedSpecialty: 'gastroenterology',
    doctorName: 'Dr. S. Venkat Raman',
    urgency: 'Medium',
    quickTip: 'Keep fasting if an upper endoscopy is recommended by doctor for morning evaluation.'
  },
  {
    id: 'kidney-urine',
    label: 'Burning Urination / Kidney Stone Pain / Swelling in Feet',
    suggestedSpecialty: 'nephrology',
    doctorName: 'Dr. R. Anitha Devi',
    urgency: 'Medium',
    quickTip: 'Drink plenty of water and bring routine urine report if already tested.'
  }
];

export const INITIAL_BOOKINGS: PatientAppointment[] = [
  {
    appointmentId: 'LH-2026-8941',
    tokenNumber: 14,
    doctor: DOCTORS[0],
    departmentName: 'General Medicine & Diabetology',
    patientName: 'Kishore Sai',
    patientAge: 32,
    patientGender: 'Male',
    patientPhone: '9848012345',
    patientEmail: 'kishore.sai207@gmail.com',
    appointmentDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    appointmentTime: '10:15 AM',
    consultationType: 'In-Hospital OPD',
    symptoms: 'Routine diabetes checkup & persistent fatigue',
    paymentMode: 'Pay at Hospital',
    bookingTimestamp: new Date().toISOString(),
    status: 'Confirmed'
  }
];
