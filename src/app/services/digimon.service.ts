import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Digimon {
  id: number;
  name: string;
  image: string;
  href: string;
}

export interface DigimonListResponse {
  content: Digimon[];
  pageable: {
    currentPage: number;
    pageSize: number;
    totalPages: number;
    totalElements: number;
  };
}

export interface DigimonDetail {
  id: number;
  name: string;
  images: Array<{ href: string; transparent: boolean }>;
  levels: Array<{ id: number; level: string }>;
  types: Array<{ id: number; type: string }>;
  attributes: Array<{ id: number; attribute: string }>;
  fields: Array<{ id: number; field: string; image: string }>;
  descriptions: Array<{ language: string; description: string }>;
}

@Injectable({
  providedIn: 'root',
})
export class DigimonService {
  private http = inject(HttpClient);
  private apiUrl = 'https://digimon-api.com/api/v1/digimon';

  /**
   * Obtiene la lista de Digimons
   * @param pageSize Cantidad de elementos
   */
  getDigimons(pageSize: number = 50): Observable<DigimonListResponse> {
    return this.http.get<DigimonListResponse>(`${this.apiUrl}?pageSize=${pageSize}`);
  }

  /**
   * Obtiene el detalle de un Digimon por su nombre o ID
   * @param identifier ID o Nombre del Digimon
   */
  getDigimonDetail(identifier: string | number): Observable<DigimonDetail> {
    return this.http.get<DigimonDetail>(`${this.apiUrl}/${identifier}`);
  }
}
