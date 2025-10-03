export interface Department {
  id: string;
  name: string;
  description: string;
  head?: string;
  location?: string;
  employeeCount: number;
  slug: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  departmentId: string;
  email: string;
  phone?: string;
  bio: string;
  image?: string;
  startDate: string;
  slug: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  publishedDate: string;
  category: 'news' | 'announcement' | 'event' | 'feature';
  slug: string;
  excerpt: string;
  featured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin';
}