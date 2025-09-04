import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Catalogo {
  Nombre?: string;
  Catalogo?: string;
  Activo?: number;
  FechaModificacion?: string;
  Id?: number;
  FechaCreacion?: string;
  IdTipoTablas?: number;
  Descripcion?: string; // según lo que devuelve tu SP
}

@Injectable({
  providedIn: 'root'
})
export class CatalogosService {
  private baseUrl = 'http://localhost:8083/api/catalogos';

  constructor(private http: HttpClient) {}

  // Listar todos los catálogos
  listarCatalogos(idCatalogo: number): Observable<Catalogo[]> {
    return this.http.get<Catalogo[]>(`${this.baseUrl}/${idCatalogo}`);
  }

  // Obtener detalle de un catálogo específico
  obtenerCatalogo(idCatalogo: number): Observable<Catalogo[]> {
    return this.http.get<Catalogo[]>(`${this.baseUrl}/${idCatalogo}`);
  }

  // Métodos para CRUD de registros (ejemplo)
  agregarRegistro(idCatalogo: number, registro: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/detalle/${idCatalogo}`, registro);
  }

  actualizarRegistro(idCatalogo: number, registro: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/detalle/${idCatalogo}`, registro);
  }

  eliminarRegistro(idCatalogo: number, idRegistro: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/detalle/${idCatalogo}/${idRegistro}`);
  }
}
