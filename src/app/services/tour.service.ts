import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StrapiList, StrapiSingle } from '../core/models/strapi.models';
import { TourAttributes } from '../core/models/tour.models';

@Injectable({ providedIn: 'root' })
export class TourService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api/tours';

  getAll(params?: Record<string, string>): Observable<StrapiList<TourAttributes>> {
    return this.http.get<StrapiList<TourAttributes>>(this.base, { params });
  }

  getById(id: number): Observable<StrapiSingle<TourAttributes>> {
    return this.http.get<StrapiSingle<TourAttributes>>(`${this.base}/${id}`);
  }

  getFeatured(): Observable<StrapiList<TourAttributes>> {
    return this.http.get<StrapiList<TourAttributes>>(this.base, {
      params: { 'filters[featured][$eq]': 'true', 'populate': 'coverImage' },
    });
  }
}
