import { StrapiAttributes } from './strapi.models';

// ---- Enums ----

export enum TourCategory {
  Cultural     = 'cultural',
  Adventure    = 'adventure',
  Gastronomy   = 'gastronomy',
  Nature       = 'nature',
  Historical   = 'historical',
  Religious    = 'religious',
  Urban        = 'urban',
}

export enum TourDifficulty {
  Easy     = 'easy',
  Moderate = 'moderate',
  Hard     = 'hard',
}

// ---- Interfaces ----

export interface TourAttributes extends StrapiAttributes {
  title: string;
  slug: string;
  description: string;
  duration: number;         // in minutes
  maxGroupSize: number;
  price: number;
  currency: string;
  category: TourCategory;
  difficulty: TourDifficulty;
  location: string;
  latitude?: number;
  longitude?: number;
  coverImage?: string;
  highlights?: string[];
  featured: boolean;
}

export interface TourStopAttributes extends StrapiAttributes {
  name: string;
  description: string;
  order: number;
  latitude: number;
  longitude: number;
  durationMinutes: number;
  imageUrl?: string;
  audioUrl?: string;
}

export interface ReviewAttributes extends StrapiAttributes {
  rating: number;       // 1-5
  comment: string;
  authorName: string;
  authorAvatar?: string;
}
