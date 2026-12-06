import { clinics, contact, doctor, services, siteUrl } from "@/lib/site";

// Postal parts for the clinics that have a single address; keyed by clinic name in site.ts.
const postal: Record<string, { streetAddress: string; addressLocality: string }> = {
  "Premiere Eye Referral Center (PERC)": {
    streetAddress: "YKM Bldg., UN Avenue cor. Alhambra St., Ermita",
    addressLocality: "Manila",
  },
  "Ideal Vision Center, SM MOA": {
    streetAddress: "3rd Floor, SM Mall of Asia",
    addressLocality: "Pasay City",
  },
};

// Only hours the site states exactly; PERC is by appointment and Maxicare varies by branch.
const hours: Record<string, { dayOfWeek: string; opens: string; closes: string }> = {
  "Ideal Vision Center, SM MOA": { dayOfWeek: "Sunday", opens: "15:00", closes: "19:00" },
};

export function physicianJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${siteUrl}/#physician`,
    name: `${doctor.fullName}, ${doctor.postNominals}`,
    description: `${doctor.title}. ${doctor.focus}.`,
    medicalSpecialty: "Ophthalmology",
    url: `${siteUrl}/`,
    image: `${siteUrl}/og-image.jpg`,
    telephone: contact.phoneHref.replace("tel:", ""),
    email: contact.email,
    areaServed: { "@type": "AdministrativeArea", name: "Metro Manila" },
    availableService: services.map((s) => ({ "@type": "MedicalProcedure", name: s.title, description: s.description })),
    location: clinics.map((c) => {
      const address = postal[c.name];
      const open = hours[c.name];
      return {
        "@type": "MedicalClinic",
        name: c.name,
        description: [c.schedule, c.note].filter(Boolean).join(". "),
        ...(address && {
          address: { "@type": "PostalAddress", ...address, addressRegion: "Metro Manila", addressCountry: "PH" },
        }),
        ...(open && {
          openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", ...open }],
        }),
      };
    }),
  };
}
