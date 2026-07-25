export interface Service {
  id: string;
  slug: string;
  title: string;
  category: 'maintenance' | 'repair' | 'performance' | 'detailing';
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  image: string;
  priceStart: number;
  estimatedTime: string;
  popular?: boolean;
  features: string[];
  benefits: string[];
  processSteps: { step: number; title: string; desc: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  rating: number;
  comment: string;
  vehicle: string;
  verified: boolean;
  date: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  category: string;
  readTime: string;
  publishDate: string;
  image: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Restoration' | 'Engine Repair' | 'Detailing' | 'Paint & Body' | 'Track Prep';
  beforeImage: string;
  afterImage: string;
  description: string;
  vehicle: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string;
  image: string;
  bio: string;
  certifications: string[];
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleYear: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
}
