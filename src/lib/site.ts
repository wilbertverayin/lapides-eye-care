export const siteUrl = "https://jomellapides.visibleclinic.com";

export const doctor = {
  name: "Jomel G. Lapides",
  fullName: "Dr. Jomel G. Lapides",
  postNominals: "MD, DPBO",
  title: "Board-Certified Ophthalmologist",
  focus: "Comprehensive Ophthalmology, Laser & Cataract Surgery",
};

export const contact = {
  email: "jglapides0225@gmail.com",
  phoneDisplay: "0963 080 3269",
  phoneHref: "tel:+639630803269",
  emailHref: "mailto:jglapides0225@gmail.com",
  bookingHref: "mailto:jglapides0225@gmail.com?subject=Appointment%20request",
};

// Formspree form that emails appointment requests to the clinic (set on main in PR #3).
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/meakjbyo";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#schedule", label: "Schedule" },
  { href: "#faq", label: "FAQs" },
  { href: "#contact", label: "Contact" },
];

export type Clinic = {
  name: string;
  tag: string;
  address: string;
  schedule: string;
  note?: string;
  mapQuery?: string;
};

export const clinics: Clinic[] = [
  {
    name: "Premiere Eye Referral Center (PERC)",
    tag: "Specialty Clinic",
    address: "YKM Bldg., UN Avenue cor. Alhambra St., Ermita, Manila",
    schedule: "Thursday (by appointment only)",
    mapQuery: "YKM Bldg UN Avenue cor Alhambra St Ermita Manila",
  },
  {
    name: "Ideal Vision Center, SM MOA",
    tag: "Vision Center",
    address: "3rd Floor, SM Mall of Asia, Pasay City",
    schedule: "Sunday, 3-7 PM",
    mapQuery: "Ideal Vision Center SM Mall of Asia Pasay City",
  },
  {
    name: "Maxicare Primary Care Clinics",
    tag: "HMO Clinic",
    address: "Multiple Locations (Cubao, Metroeast, Hemady, VV Soliven, Otis)",
    schedule: "Tuesday (Cubao & Metroeast), Friday (Hemady & VV Soliven), Saturday (Otis & VV Soliven)",
    note: "Maxicare HMO cardholders only",
  },
];

export type ClinicDay = {
  day: string;
  short: string;
  clinic?: string;
  where?: string;
  detail?: string;
};

export const week: ClinicDay[] = [
  { day: "Monday", short: "Mon" },
  {
    day: "Tuesday",
    short: "Tue",
    clinic: "Maxicare Primary Care Clinics",
    where: "Cubao & Metroeast",
    detail: "Maxicare HMO cardholders only",
  },
  { day: "Wednesday", short: "Wed" },
  {
    day: "Thursday",
    short: "Thu",
    clinic: "Premiere Eye Referral Center (PERC)",
    where: "Ermita, Manila",
    detail: "By appointment only",
  },
  {
    day: "Friday",
    short: "Fri",
    clinic: "Maxicare Primary Care Clinics",
    where: "Hemady & VV Soliven",
    detail: "Maxicare HMO cardholders only",
  },
  {
    day: "Saturday",
    short: "Sat",
    clinic: "Maxicare Primary Care Clinics",
    where: "Otis & VV Soliven",
    detail: "Maxicare HMO cardholders only",
  },
  {
    day: "Sunday",
    short: "Sun",
    clinic: "Ideal Vision Center, SM MOA",
    where: "3rd Floor, SM Mall of Asia, Pasay City",
    detail: "3-7 PM",
  },
];

export const officeHours = [
  { day: "Tuesday", place: "Cubao & Metroeast Clinics" },
  { day: "Thursday", place: "PERC (by appointment)" },
  { day: "Friday", place: "Hemady & VV Soliven Clinics" },
  { day: "Saturday", place: "Otis & VV Soliven Clinics" },
  { day: "Sunday", place: "SM MOA (3-7 PM)" },
];

export const services = [
  {
    title: "General Eye Consultation",
    description: "Comprehensive eye examinations and vision assessments for patients of all ages.",
    features: ["Complete vision testing", "Eye health evaluation", "Prescription updates", "Preventive care"],
  },
  {
    title: "Cataract Screening & Surgery",
    description: "Advanced cataract diagnosis and state-of-the-art surgical treatment options.",
    features: ["Early detection", "Pre-surgical evaluation", "Modern surgical techniques", "Post-operative care"],
  },
  {
    title: "Laser Procedures",
    description: "Precision laser treatments for various eye conditions and vision correction.",
    features: ["Laser vision correction", "Retinal treatments", "Glaucoma management", "Advanced technology"],
  },
  {
    title: "Eye Health Maintenance",
    description: "Ongoing care and monitoring to preserve optimal eye health and vision.",
    features: ["Regular check-ups", "Disease prevention", "Health monitoring", "Lifestyle guidance"],
  },
  {
    title: "HMO Eye Check-ups",
    description: "Comprehensive eye examinations covered under Maxicare HMO plans.",
    features: ["Maxicare coverage", "Routine examinations", "Health screenings", "Insurance processing"],
  },
];
