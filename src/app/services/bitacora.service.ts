import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom, Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { BitacoraItem, BitacoraResponse, CorreoUsuario } from '../models/bitacora.model';

@Injectable({
  providedIn: 'root'
})
export class BitacoraService {
  private readonly BASE_URL = environment.bitacoraApiUrl;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
  }

  // Registrar acción en bitácora
  async registrarAccion(payload: { idUsuarios: number; cuenta: string; idAcciones: number; activo?: number }): Promise<void> {
    try {
      const body = {
        idUsuarios: payload.idUsuarios,
        cuenta: payload.cuenta,
        idAcciones: payload.idAcciones,
        activo: payload.activo ?? 1
      };

      console.log('Enviando a bitácora:', body);

      const response = await firstValueFrom(
        this.http.post<any>(`${this.BASE_URL}/api/bitacora`, body, { headers: this.getHeaders() })
      );
      
      console.log('Respuesta de bitácora:', response);
    } catch (error: any) {
      console.error('Error completo al registrar en bitácora:', error);
      console.error('URL:', `${this.BASE_URL}/api/bitacora`);
      console.error('Payload recibido:', payload);
      console.error('Status:', error.status);
      console.error('Mensaje de error:', error.error);
      throw error;
    }
  }

  // Parsear correos desde string JSON
  parseCorreoPrincipal(correoPrincipal?: string): CorreoUsuario[] {
    try {
      if (!correoPrincipal) return [];
      const parsed = JSON.parse(correoPrincipal);
      return Array.isArray(parsed) ? parsed as CorreoUsuario[] : [];
    } catch (e) {
      console.warn('Error parseando correoPrincipal:', correoPrincipal, e);
      return [];
    }
  }

  // Obtener bitácora con filtros y paginación
  getBitacora(page: number = 1, limit: number = 10, filtros?: any): Observable<BitacoraResponse> {
    let url = `${this.BASE_URL}/api/bitacora?page=${page}&limit=${limit}`;

    if (filtros) {
      const params = new URLSearchParams();
      Object.keys(filtros).forEach(key => {
        if (filtros[key] !== undefined && filtros[key] !== null && filtros[key] !== '') {
          params.append(key, filtros[key]);
        }
      });
      const query = params.toString();
      if (query) {
        url += `&${query}`;
      }
    }

    return this.http.get<BitacoraResponse>(url).pipe(
      map((response: BitacoraResponse) => {
        // Normalizar data
        const data: BitacoraItem[] = Array.isArray(response?.data) ? response.data : [];

        response.data = data.map((item: BitacoraItem) => ({
          ...item,
          correosUsuario: item?.correosUsuario?.length
            ? item.correosUsuario
            : this.parseCorreoPrincipal(item.correoPrincipal)
        }));

        return response;
      })
    );
  }
}