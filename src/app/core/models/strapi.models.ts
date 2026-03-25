// Strapi v4 REST API response wrappers

export interface StrapiAttributes {
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface StrapiEntry<T extends StrapiAttributes> {
  id: number;
  attributes: T;
}

export interface StrapiMeta {
  pagination?: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export interface StrapiList<T extends StrapiAttributes> {
  data: StrapiEntry<T>[];
  meta: StrapiMeta;
}

export interface StrapiSingle<T extends StrapiAttributes> {
  data: StrapiEntry<T>;
  meta: StrapiMeta;
}

export interface StrapiError {
  data: null;
  error: {
    status: number;
    name: string;
    message: string;
    details: unknown;
  };
}
