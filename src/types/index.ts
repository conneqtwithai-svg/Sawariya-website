export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  link: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: {
    platform: string;
    url: string;
  }[];
}

export interface NavItem {
  label: string;
  href: string;
}
