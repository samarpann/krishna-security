export interface SiteSettings {
  companyName: string;
  tagline: string;
  foundedYear: string;
  copyrightYears: string;
  founderName: string;
  founderRole: string;
  directorName: string;
  psaraSerial: string;
  psaraIssueDate: string;
  psaraValidUntil: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  tickerText: string;
  rallyTitle: string;
  rallyDate: string;
  rallyLocation: string;
  phone: string;
  whatsappNumber: string;
  website: string;
  email: string;
  delhiAddress: string;
  upAddress: string;
  statGuards: string;
  statClients: string;
  statYears: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  iconName: string;
  isActive: boolean;
  sortOrder: number;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  imageUrl: string;
  publishDate: string;
  readTime: string;
  isPublished: boolean;
  createdAt: string;
}

export interface ClientItem {
  id: number;
  name: string;
  location: string;
  sector: string;
  logoUrl: string | null;
  logoBg: string | null;
  isFeatured: boolean;
  sortOrder: number;
}

export interface JobOpening {
  id: number;
  title: string;
  category: string;
  location: string;
  shift: string;
  salaryRange: string;
  interviewDate: string;
  description: string;
  isActive: boolean;
}

export interface EnquiryItem {
  id: number;
  type: "quote" | "contact" | "job";
  name: string;
  phone: string;
  email: string;
  service: string;
  sector: string;
  message: string;
  status: "New" | "Contacted" | "Survey Scheduled" | "Closed";
  adminNotes: string;
  createdAt: string;
}

export interface TestimonialItem {
  id: number;
  author: string;
  role: string;
  quote: string;
  rating: number;
  isActive: boolean;
}
