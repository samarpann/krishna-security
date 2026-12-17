import type { SiteSettings } from "./types";

export const DEFAULT_SETTINGS: SiteSettings = {
  companyName: "KRISHNA SECURITY & PLACEMENT PVT LTD",
  tagline: "Since 2005 · Trusted Security",
  foundedYear: "2005",
  copyrightYears: "2005–2026",
  founderName: "Late Sh. R. S. Tomar",
  founderRole: "Inspector, Delhi Police (Founder)",
  directorName: "Mr. Sittin Tomar",
  psaraSerial: "PSA/L/15/DL/2022/NOV/3/982",
  psaraIssueDate: "2022-11-03",
  psaraValidUntil: "2027-11-02",
  heroEyebrow: "SINCE 2005 · POLICE-GRADE DISCIPLINE & VERIFIED MANPOWER",
  heroTitle: "Welcome to Krishna Security",
  heroSubtitle:
    "Founded in 2005 by Late Sh. R. S. Tomar, Inspector, Delhi Police. Protecting offices, factories, hospitals, schools, farm houses & residential societies with police-verified guards, bouncers, PSOs, housekeeping & placement solutions.",
  tickerText:
    "KRISHNA SECURITY & PLACEMENT PVT LTD • Since 2005 · PSARA Licensed (PSA/L/15/DL/2022/NOV/3/982) • Security Guards, Celebrity & VIP Bouncers, PSO, Housekeeping & Placement • Call: 011-35949403 | 7827602788",
  rallyTitle: "Guard & Placement Recruitment Drive — Delhi NCR & Ghaziabad",
  rallyDate: "2026-12-28",
  rallyLocation: "D-9/A Street No. 8, Jyoti Colony, Shahdara, Delhi - 110032",
  phone: "011-35949403 | 7827602788",
  whatsappNumber: "917827602788",
  website: "www.krishnasecurity.in",
  email: "krishna.security01@gmail.com",
  delhiAddress:
    "D-9/A, Street No. 8, Jyoti Colony, Shahdara, Delhi - 110032 (Near Durga Puri Chowk)",
  upAddress: "G-2/819, Shalimar Garden, Extn.-1, Sahibabad, Ghaziabad (U.P.) - 201005",
  statGuards: "500+",
  statClients: "90+",
  statYears: "21+",
};

export const SEED_SERVICES = [
  {
    slug: "security-guard-services",
    title: "Security Guard Services",
    shortDesc:
      "Trained armed and unarmed guards for offices, banks, malls, hospitals and institutions.",
    fullDesc:
      "Police-verified, alert, and uniformed armed & unarmed security guards trained in access control, drill, courteous public conduct, and immediate incident reporting.",
    highlights: [
      "Armed & unarmed guards for offices, banks, malls, hospitals & schools",
      "Mandatory Delhi Police / background verification prior to site deployment",
      "Visitor logbooks, emergency response readiness & shift handovers",
      "24×7 backup support and rapid guard replacement guarantee",
    ],
    iconName: "ShieldCheck",
    sortOrder: 1,
  },
  {
    slug: "industrial-factory-security",
    title: "Industrial & Factory Security",
    shortDesc:
      "Gate management, visitor and vehicle checks, patrolling and night-shift supervision.",
    fullDesc:
      "Comprehensive factory and warehouse protection built around strict material-inward/outward verification, vehicle gate logs, perimeter patrolling, and fire-safety readiness.",
    highlights: [
      "Strict factory gate control and material movement register checks",
      "Commercial vehicle inspection, challan verification & loading bay watch",
      "Fire-safety awareness and night-shift surprise patrolling audits",
      "Serving industrial belts across Jhilmil, Okhla, Bhopra, Mandoli & Noida",
    ],
    iconName: "Factory",
    sortOrder: 2,
  },
  {
    slug: "residential-society-security",
    title: "Residential & Society Security",
    shortDesc:
      "Guards for housing societies, apartments and gated colonies.",
    fullDesc:
      "Resident-friendly yet firm gated community security balancing polite hospitality for families and guests with strict verification for delivery, cab, and vendor entry.",
    highlights: [
      "24×7 main gate access control for RWAs, apartments & farm houses",
      "Vendor, maid, courier & visitor entry verification logs",
      "Tower patrolling, parking discipline & night perimeter rounds",
      "Trusted by RWAs across Greater Kailash, Pamposh Enclave, Dilshad Colony & Indirapuram",
    ],
    iconName: "Building2",
    sortOrder: 3,
  },
  {
    slug: "event-vip-security",
    title: "Event & VIP Security",
    shortDesc:
      "Crowd management and personal protection for events, functions and gatherings.",
    fullDesc:
      "Structured event security deployment handling guest screening, stage and VIP enclosure protection, parking coordination, and calm crowd flow for corporate and social gatherings.",
    highlights: [
      "Corporate conferences, exhibitions, weddings & religious gatherings",
      "Entry pass verification, frisking & bag screening stations",
      "VIP corridor protection & emergency evacuation coordination",
      "Scalable teams deployed across Delhi NCR venues on short notice",
    ],
    iconName: "CalendarCheck",
    sortOrder: 4,
  },
  {
    slug: "bouncer-services",
    title: "Bouncer Services",
    shortDesc:
      "Trained & professional bouncers for Celebrity Security, VIP Protection, Event & Show Security & High-Profile Personal Safety.",
    fullDesc:
      "Krishna Security & Placement Pvt. Ltd. provides trained, physically fit, and professional bouncers to ensure safety, protection, and peace of mind across celebrity appearances, VIP venues, events, clubs, and weddings.",
    highlights: [
      "Celebrity Security & High-Profile Personal Safety",
      "VIP Protection & Event / Show Security",
      "Physically fit, well-groomed personnel in sharp formal or tactical attire",
      "Trusted across Delhi & Ghaziabad for clubs, hotels, weddings & crowd control",
    ],
    iconName: "UserCheck",
    sortOrder: 5,
  },
  {
    slug: "personal-security-officer-pso",
    title: "PSO (Personal Security Officer)",
    shortDesc:
      "Personal security officers for individuals, executives and families, with discreet and alert protection.",
    fullDesc:
      "Dedicated close-protection officers providing discreet, alert personal security for corporate directors, public figures, visiting executives, and families.",
    highlights: [
      "Close-protection protocols, route awareness & threat assessment",
      "Discreet, articulate officers suited for executive & family travel",
      "Armed or unarmed PSO options compliant with licensing norms",
      "Full-time monthly retainers or short-term NCR travel assignments",
    ],
    iconName: "ShieldAlert",
    sortOrder: 6,
  },
  {
    slug: "housekeeping-staff",
    title: "Housekeeping Staff",
    shortDesc:
      "Trained housekeeping and facility staff for offices, factories, hospitals, societies and institutions.",
    fullDesc:
      "Verified, uniformed housekeeping and facility maintenance personnel keeping hospitals, schools, corporate floors, malls, and residential towers spotless and hygienic.",
    highlights: [
      "Hospital-grade sanitization, school upkeep & corporate floor care",
      "Pantry, washroom, common-area & waste management checklists",
      "Single-vendor convenience combining Security + Housekeeping teams",
      "Supervised daily attendance and quality inspection rounds",
    ],
    iconName: "Sparkles",
    sortOrder: 7,
  },
  {
    slug: "placement-manpower-supply",
    title: "Placement & Manpower Supply",
    shortDesc:
      "Recruitment of security staff, supervisors, housekeeping, office and other skilled or unskilled manpower.",
    fullDesc:
      "Ethical, transparent recruitment and placement services empowering youth and ex-servicemen with dignified roles across security, supervision, housekeeping, and office support.",
    highlights: [
      "Fair, transparent hiring for youth, ex-servicemen & trained staff",
      "Supply of guards, field supervisors, housekeeping, peons & helpers",
      "Document verification, statutory compliance & onboarding support",
      "Carrying forward Late Sh. R. S. Tomar's mission of dignified employment",
    ],
    iconName: "Users",
    sortOrder: 8,
  },
  {
    slug: "supervision-training",
    title: "Supervision & Training",
    shortDesc:
      "Field officers, regular inspections, refresher training and 24×7 control support.",
    fullDesc:
      "Active field-officer supervision, surprise night checks, refresher drills, and round-the-clock control room monitoring ensuring police-grade standards at every post.",
    highlights: [
      "Dedicated field officers conducting surprise day & night site checks",
      "Refresher training in drill, fire-safety, access control & reporting",
      "24×7 control room escalation & rapid incident coordination",
      "Clear daily reporting registers & client feedback reviews",
    ],
    iconName: "Radio",
    sortOrder: 9,
  },
];

export const SEED_BLOGS = [
  {
    slug: "from-delhi-police-discipline-to-private-security-since-2005",
    title: "From Delhi Police Discipline to Private Security: Our Legacy Since 2005",
    category: "Company Legacy",
    excerpt:
      "How Late Sh. R. S. Tomar, Inspector, Delhi Police, founded Krishna Security & Placement Pvt Ltd in 2005 to bring honesty, alertness, and dignified employment to NCR.",
    content:
      "Krishna Security & Placement Pvt Ltd was founded in 2005 by Late Sh. R. S. Tomar, Inspector, Delhi Police. After years of ground-level policing, he saw first-hand how urgently families, schools, hospitals, and industries needed dependable and honest security.\n\nHis policing career taught a simple truth: real security is never just standing at a gate. It means constant alertness, swift first response, disciplined uniform turn-out, polite behaviour with the public, and clear written reporting.\n\nToday, licensed under the Government of NCT of Delhi PSARA (Serial No. PSA/L/15/DL/2022/NOV/3/982), we carry his legacy forward across 90+ satisfied clients in Delhi NCR, Shahdara, Ghaziabad, Noida, and Greater Noida—protecting communities while providing ethical employment for youth and ex-servicemen.",
    author: "Krishna Security Editorial",
    imageUrl: "/images/guard-gate-team.jpg",
    publishDate: "2026-12-01",
    readTime: "4 min read",
    isPublished: true,
  },
  {
    slug: "psara-compliance-checklist-for-hospitals-schools-and-rwas",
    title: "PSARA Compliance Checklist for Hospitals, Schools & Housing Societies",
    category: "Compliance & Safety",
    excerpt:
      "Why verifying your security agency's NCT Delhi PSARA licence, police verification records, and field supervision schedule protects your institution from liability.",
    content:
      "Hiring an unverified guard agency exposes hospitals, schools, and Residential Welfare Associations (RWAs) to serious compliance and safety risks. Under the Private Security Agencies (Regulation) Act (PSARA), agencies operating in Delhi must hold a valid Controlling Authority licence.\n\nBefore onboarding any security partner, management committees should verify four essentials:\n1. Active PSARA Licence Certificate & validity dates (Krishna Security holds NCT Delhi Licence PSA/L/15/DL/2022/NOV/3/982 valid through 02/11/2027).\n2. Documented police verification & Aadhaar records for every deployed guard.\n3. Site-specific SOPs—such as patient-visitor flow for hospitals, child pick-up safety for schools, and delivery verification for RWAs.\n4. Surprise night-shift inspections by field officers backed by a 24×7 control room.",
    author: "Operations & Compliance Desk",
    imageUrl: "/images/guard-front-1.jpg",
    publishDate: "2026-11-18",
    readTime: "5 min read",
    isPublished: true,
  },
  {
    slug: "industrial-factory-gate-control-and-material-movement-best-practices",
    title: "Industrial & Factory Gate Control: Stopping Shrinkage & Night-Shift Risks",
    category: "Industrial Security",
    excerpt:
      "Practical gate-management protocols—from inward/outward challan logs to vehicle checks and surprise night-shift supervision—for NCR manufacturing units.",
    content:
      "Manufacturing plants, metal works, garment factories, and warehouses across Jhilmil, Okhla, Bhopra, Mandoli, and Greater Noida face round-the-clock operational risks around loading bays and shift changes.\n\nAt Krishna Security, our Industrial & Factory Security protocol enforces strict multi-layer gate discipline:\n• Separate registers for visitors, contract workers, and commercial transport vehicles.\n• Cross-checking outward gate passes against authorized dispatch challans.\n• Basic fire-safety awareness and extinguisher readiness checks during evening rounds.\n• Unscheduled field-officer inspections during late-night hours so perimeter posts stay alert.",
    author: "Field Supervision Team",
    imageUrl: "/images/guard-back-uniform.jpg",
    publishDate: "2026-10-25",
    readTime: "4 min read",
    isPublished: true,
  },
  {
    slug: "how-trained-bouncers-and-event-security-keep-venues-safe-and-welcoming",
    title: "How Trained Bouncers & Event Guards Keep Venues Both Safe and Welcoming",
    category: "Event & Hospitality",
    excerpt:
      "Modern hospitality, retail showrooms, gyms, and wedding venues require calm de-escalation just as much as physical presence.",
    content:
      "Whether managing entry at a five-star hotel, a high-footfall retail showroom, a fitness studio, or a large family wedding, effective venue security balances firmness with courtesy.\n\nOur Bouncer and Event Security teams are trained to greet guests politely while enforcing pass checks, parking order, and VIP perimeter boundaries. By spotting friction early and using calm verbal de-escalation, trained personnel prevent disturbances before they affect guests.",
    author: "Event Security Division",
    imageUrl: "/images/guard-senior.jpg",
    publishDate: "2026-09-30",
    readTime: "3 min read",
    isPublished: true,
  },
];

export const SEED_FEATURED_CLIENTS = [
  {
    name: "Migsun Group",
    location: "Greater Noida & Ghaziabad",
    sector: "Real Estate & Townships",
    logoUrl: "/images/client-migsun.jpg",
    logoBg: "#ffffff",
    isFeatured: true,
    sortOrder: 1,
  },
  {
    name: "Ansal API / Ansal Plaza Mall",
    location: "Greater Noida",
    sector: "Commercial & Integrated Townships",
    logoUrl: "/images/client-ansal.jpg",
    logoBg: "#ffffff",
    isFeatured: true,
    sortOrder: 2,
  },
  {
    name: "The Raymond Shop",
    location: "Delhi NCR",
    sector: "Retail Flagship Showrooms",
    logoUrl: "/images/client-raymond.jpg",
    logoBg: "#e41c38",
    isFeatured: true,
    sortOrder: 3,
  },
  {
    name: "Vianet Media Pvt Ltd",
    location: "Vishwas Nagar, Delhi",
    sector: "Media & Corporate Studios",
    logoUrl: "/images/client-vianet.jpg",
    logoBg: "#000000",
    isFeatured: true,
    sortOrder: 4,
  },
  {
    name: "Ghai Infra",
    location: "Delhi NCR",
    sector: "Infrastructure & Living",
    logoUrl: "/images/client-ghai-infra.jpg",
    logoBg: "#4c1927",
    isFeatured: true,
    sortOrder: 5,
  },
];

// All 90 clients from the official Krishna Security Client List PDF
export const SEED_DIRECTORY_CLIENTS: Array<{
  name: string;
  location: string;
  sector: string;
}> = [
  { name: "M/S Jai Jagdambe Garments", location: "Gandhi Nagar", sector: "Industrial & Garments" },
  { name: "M/S Ashutosh Denim Pvt. Ltd", location: "Gandhi Nagar", sector: "Industrial & Garments" },
  { name: "M/S Supreme Transport Solution Pvt. Ltd", location: "Pitampura, New Delhi", sector: "Logistics & Transport" },
  { name: "M/S Narula Paints Pvt. Ltd", location: "Shahdara", sector: "Industrial & Manufacturing" },
  { name: "M/S Wunderhommz Inc.", location: "Okhla Phase-2", sector: "Commercial & Corporate" },
  { name: "M/S Varun Automobiles", location: "Bhopra, U.P.", sector: "Automotive & Commercial" },
  { name: "M/S Krishna Metal Manufacture Pvt. Ltd.", location: "Jhilmil", sector: "Industrial & Manufacturing" },
  { name: "M/S Industrial Plastic Modulers", location: "Jhilmil, Shahdara", sector: "Industrial & Manufacturing" },
  { name: "M/S Arranges Retail India Pvt. Ltd.", location: "Gandhi Nagar", sector: "Retail & Commercial" },
  { name: "M/S Dilli Darbar Food Pvt. Ltd", location: "Shahdara", sector: "Hospitality & Food" },
  { name: "M/S Ladoo Gopal Restaurants", location: "Jhilmil", sector: "Hospitality & Food" },
  { name: "M/S Mukund Metal", location: "Jhilmil", sector: "Industrial & Manufacturing" },
  { name: "M/S Aman Metal", location: "Jhilmil", sector: "Industrial & Manufacturing" },
  { name: "M/S Prem Wire Industries", location: "Jhilmil", sector: "Industrial & Manufacturing" },
  { name: "M/S Ronson Cable", location: "Jhilmil", sector: "Industrial & Manufacturing" },
  { name: "M/S Naveen Bharti Public School", location: "Shahdara", sector: "School & Education" },
  { name: "M/S Little Flower School", location: "Shahdara", sector: "School & Education" },
  { name: "M/S Pramod Associates", location: "Surajmal Vihar", sector: "Commercial & Corporate" },
  { name: "M/S M N Fashion", location: "Okhla", sector: "Industrial & Garments" },
  { name: "M/S Saraswati School", location: "Loni, Ghaziabad", sector: "School & Education" },
  { name: "M/S Shiva Transport", location: "Shahdara, Delhi", sector: "Logistics & Transport" },
  { name: "M/S Yamuto Enterprises", location: "Safdarjung Enclave, New Delhi", sector: "Commercial & Corporate" },
  { name: "M/S Singh Service Center IBP Co. Ltd", location: "Loni Road, Shahdara", sector: "Automotive & Commercial" },
  { name: "M/S One Up Trade Network Pvt. Ltd", location: "Lajpat Nagar", sector: "Commercial & Corporate" },
  { name: "M/S G.T.C Hotel", location: "Greater Kailash", sector: "Hospitality & Food" },
  { name: "M/S All Needs Supermarket", location: "Rajdhani Enclave", sector: "Retail & Commercial" },
  { name: "M/S Kalra Construction", location: "Hemkunt Colony", sector: "Infrastructure & Real Estate" },
  { name: "M/S K.S.M Electronics", location: "Laxmi Nagar", sector: "Retail & Commercial" },
  { name: "Dr. R.K. Sharma Clinic", location: "Greater Kailash", sector: "Hospital & Healthcare" },
  { name: "M/S One Products", location: "Okhla", sector: "Industrial & Manufacturing" },
  { name: "Dr. Suman Chawla", location: "Greater Kailash", sector: "Hospital & Healthcare" },
  { name: "M/s G.S.T Pvt Ltd (Water Treatment Plant)", location: "Shahdara", sector: "Industrial & Manufacturing" },
  { name: "M/S Residents Welfare Association", location: "Pamposh Enclave, New Delhi", sector: "Residential & RWA" },
  { name: "M/S Residents Welfare Association", location: "Hemkunt Colony, New Delhi", sector: "Residential & RWA" },
  { name: "M/S Windsor Mansion", location: "Greater Kailash", sector: "Residential & RWA" },
  { name: "M/S Maa Vaishnavi Sponge LTD", location: "Civil Township, Rourkela", sector: "Industrial & Manufacturing" },
  { name: "M/S Residents Welfare Association", location: "Alfa-1, Noida", sector: "Residential & RWA" },
  { name: "M/S Residents Welfare Association", location: "Dilshad Colony, New Delhi", sector: "Residential & RWA" },
  { name: "M/S Kunj Business Center", location: "Greater Kailash", sector: "Commercial & Corporate" },
  { name: "M/S Studio Dollywood", location: "Chirag Delhi", sector: "Media & Corporate" },
  { name: "M/S Shanti Mukund Hospital", location: "Preet Vihar", sector: "Hospital & Healthcare" },
  { name: "M/S Sumit Aviation Pvt. Ltd.", location: "Greater Kailash", sector: "Commercial & Corporate" },
  { name: "M/S Confoss Construction", location: "Vasant Kunj", sector: "Infrastructure & Real Estate" },
  { name: "M/S Travel Concept International", location: "Sheikh Sarai Phase-II, New Delhi", sector: "Commercial & Corporate" },
  { name: "M/S Shiv Tourist Taxi Service", location: "Greater Kailash", sector: "Logistics & Transport" },
  { name: "M/s Durga Plastic", location: "Karkardooma", sector: "Industrial & Manufacturing" },
  { name: "M/S Migsun Ultimo", location: "Greater Noida", sector: "Infrastructure & Real Estate" },
  { name: "K.D. Field Public School", location: "Shahdara", sector: "School & Education" },
  { name: "M/S Jain Eye Hospital", location: "Shahdara", sector: "Hospital & Healthcare" },
  { name: "M/S Jindal Oil Meals", location: "Shahdara", sector: "Industrial & Manufacturing" },
  { name: "M/S A-One Products", location: "Okhla", sector: "Industrial & Manufacturing" },
  { name: "Mr. Surjit Singh Bindra", location: "Hemkunt Colony", sector: "Residential & RWA" },
  { name: "M/S Kumar Overseas Pvt. Ltd.", location: "Okhla, New Delhi", sector: "Commercial & Corporate" },
  { name: "M/S Indus Hotel (Five Star Hotel)", location: "CBD Ground, Near Cross River Mall", sector: "Hospitality & Food" },
  { name: "M/S Chauhan Optical", location: "Shahdara, Delhi", sector: "Retail & Commercial" },
  { name: "M/S Migsun Pmay", location: "Rajender Nagar, Ghaziabad", sector: "Infrastructure & Real Estate" },
  { name: "M/S Pooja Marriage Hall", location: "Shahdara, Delhi", sector: "Hospitality & Food" },
  { name: "Shri Shyam Ji Metal", location: "Shahdara", sector: "Industrial & Manufacturing" },
  { name: "M/S Creative Minerals (India) Pvt Ltd", location: "Greater Noida, U.P.", sector: "Industrial & Manufacturing" },
  { name: "M/S R.W.A Society Jyoti Nagar", location: "Shahdara, Delhi", sector: "Residential & RWA" },
  { name: "M/S Urmil Jewelers", location: "Ram Nagar, Shahdara, Delhi", sector: "Retail & Commercial" },
  { name: "M/S Windsor Mansion", location: "Greater Noida", sector: "Residential & RWA" },
  { name: "M/S Aman Furniture Store", location: "Krishna Nagar, Delhi", sector: "Retail & Commercial" },
  { name: "M/S Rohan Departmental Store", location: "Dilshad Garden, Delhi", sector: "Retail & Commercial" },
  { name: "Girraj Ji Stone Crushers Pvt Ltd.", location: "Delhi NCR", sector: "Industrial & Manufacturing" },
  { name: "M/S Aggarwal Sweets", location: "Ram Nagar, Shahdara", sector: "Hospitality & Food" },
  { name: "M/S Green Mansion", location: "Greater Noida", sector: "Residential & RWA" },
  { name: "S B B Enterprises", location: "Shahdara", sector: "Commercial & Corporate" },
  { name: "M/S Pratik Enterprises", location: "Dilshad Garden, Delhi", sector: "Commercial & Corporate" },
  { name: "M/S Dhirson Jewelers", location: "Lajpat Nagar", sector: "Retail & Commercial" },
  { name: "M/S Rama Jewelers", location: "Lajpat Nagar", sector: "Retail & Commercial" },
  { name: "M/S Anytime Fitness Gym", location: "Preet Vihar", sector: "Fitness & Hospitality" },
  { name: "M/S Gold Gym", location: "Karkardooma", sector: "Fitness & Hospitality" },
  { name: "M/S Crystal by Tarun Designer Pvt. Ltd", location: "Geeta Colony", sector: "Retail & Commercial" },
  { name: "M/S Migsun Group (MGM)", location: "Greater Noida", sector: "Infrastructure & Real Estate" },
  { name: "M/S Frendz Forever Appliances (India)", location: "Mandoli", sector: "Industrial & Manufacturing" },
  { name: "M/S Attune Matrimonial Services Pvt Ltd", location: "Surajmal Vihar", sector: "Commercial & Corporate" },
  { name: "M/S Champin Elcom Private Limited", location: "Greater Noida", sector: "Industrial & Manufacturing" },
  { name: "M/S Ansal Plaza Mall", location: "Greater Noida", sector: "Retail & Commercial" },
  { name: "M/S Arham Hygienix", location: "Okhla Phase-2", sector: "Industrial & Manufacturing" },
  { name: "M/S Chaska Restaurant", location: "Surajmal Vihar", sector: "Hospitality & Food" },
  { name: "M/s Exotica East Square RWA", location: "Indirapuram", sector: "Residential & RWA" },
];

export const SEED_JOBS = [
  {
    title: "Trained Security Guard (Armed / Unarmed)",
    category: "Security Guard",
    location: "Shahdara, East Delhi, Noida & Greater Noida",
    shift: "8 / 12 Hour Day & Night Shifts",
    salaryRange: "₹16,000 – ₹22,000 / month + PF/ESIC",
    interviewDate: "2026-12-28",
    description:
      "Hiring physically fit, disciplined security guards for residential societies, hospitals, schools, and industrial gates. Ex-servicemen & experienced guards preferred.",
    isActive: true,
  },
  {
    title: "Bouncer & Event Security Personnel",
    category: "Bouncer / Event",
    location: "Greater Kailash, Preet Vihar & Ghaziabad",
    shift: "Event / Rotational Evening Shifts",
    salaryRange: "₹20,000 – ₹28,000 / month",
    interviewDate: "2026-12-30",
    description:
      "Seeking tall, well-groomed, calm-natured bouncers for hotels, clubs, marriage halls, gyms, and corporate events.",
    isActive: true,
  },
  {
    title: "Personal Security Officer (PSO)",
    category: "Executive Protection",
    location: "Delhi NCR",
    shift: "Full-Time Retainer",
    salaryRange: "₹25,000 – ₹35,000 / month",
    interviewDate: "2027-01-04",
    description:
      "Alert, discreet close-protection officers with prior police/military or verified executive guarding background.",
    isActive: true,
  },
  {
    title: "Housekeeping & Facility Staff / Supervisors",
    category: "Housekeeping & Placement",
    location: "Shahdara, Okhla, Sahibabad & Indirapuram",
    shift: "Day Shifts",
    salaryRange: "₹14,000 – ₹19,000 / month",
    interviewDate: "2027-01-06",
    description:
      "Recruiting dependable housekeeping attendants and field supervisors for hospitals, schools, corporate offices, and RWAs.",
    isActive: true,
  },
];

export const SEED_TESTIMONIALS = [
  {
    author: "Management Committee",
    role: "Exotica East Square RWA, Indirapuram",
    quote:
      "Krishna Security handles our main gate access, visitor logging, and night patrolling with remarkable discipline. Their guards are polite with residents yet firm on security rules.",
    rating: 5,
  },
  {
    author: "Hospital Administration",
    role: "Multi-Specialty Healthcare Partner, East Delhi",
    quote:
      "From patient-visitor crowd management to emergency gate readiness and housekeeping support, Krishna Security's supervision team keeps operations running smoothly 24×7.",
    rating: 5,
  },
  {
    author: "Plant Operations Head",
    role: "Manufacturing Unit, Jhilmil Industrial Area",
    quote:
      "Their factory gate control, inward/outward material verification, and surprise night-shift checks brought immediate accountability to our plant perimeter.",
    rating: 5,
  },
  {
    author: "Principal's Office",
    role: "Senior Secondary School, Shahdara",
    quote:
      "Every guard deployed on our school campus is police-verified, punctual, and courteous with parents and children. We have trusted them for years.",
    rating: 5,
  },
];
