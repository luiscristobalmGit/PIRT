import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Catalogo {
  Nombre?: string;
  Catalogo?: string;
  Activo?: number;
  FechaModificacion?: string;
  Id?: number;  // <-- Este es el campo que podría ser undefined
  FechaCreacion?: string;
  IdTipoTablas?: number;
  Descripcion?: string;
  // Campos para relaciones comunes
  IdUsuario?: number;
  IdUsuarios?: number;
  Usuario_Paterno?: string;
  Usuario_Materno?: string;
  Usuario_Nombre?: string;
  Usuarios_Paterno?: string;
  Usuarios_Materno?: string;
  Usuarios_Nombre?: string;
  Usuarios_Cuenta?: string;
  IdRol?: number;
  Rol_Descripcion?: string;
  IdDepartamento?: number;
  Departamento_Descripcion?: string;
  // Campos dinámicos adicionales
  [key: string]: any;
}

export interface CatalogoResponse {
  exito: number;
  mensaje: string;
  nuevoId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class CatalogosService {
  private readonly BASE_URL = environment.catalogosApiUrl;

  constructor(private http: HttpClient) {}

  listarCatalogos(idCatalogo: number): Observable<Catalogo[]> {
    return this.http.get<Catalogo[]>(`${this.BASE_URL}/${idCatalogo}`);
  }

  obtenerCatalogo(idCatalogo: number): Observable<Catalogo[]> {
    const url = `${this.BASE_URL}/${idCatalogo}`;
    return this.http.get<Catalogo[]>(url);
  }

  ejecutarAccionCatalogo(accion: number, idCatalogo: number, datos: any): Observable<CatalogoResponse> {
    const params = new HttpParams()
      .set('accion', accion.toString())
      .set('idCatalogo', idCatalogo.toString());

    console.log('Enviando datos al backend:', {
      accion,
      idCatalogo,
      datos,
      url: `${this.BASE_URL}/accion`,
      params: params.toString()
    });

    // Asegurarnos de que los datos sean un JSON string
    let datosEnviar = datos;
    if (typeof datos === 'object') {
      datosEnviar = JSON.stringify(datos);
    }

    return this.http.post<CatalogoResponse>(`${this.BASE_URL}/accion`, datosEnviar, { 
      params,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  // Método específico para insertar un nuevo registro
  insertarRegistro(idCatalogo: number, registro: any): Observable<CatalogoResponse> {
    return this.ejecutarAccionCatalogo(1, idCatalogo, registro);
  }

  // Método específico para actualizar un registro
  actualizarRegistro(idCatalogo: number, registro: any): Observable<CatalogoResponse> {
    return this.ejecutarAccionCatalogo(3, idCatalogo, registro);
  }

  // Método específico para eliminar un registro de forma lógica
  eliminarRegistro(idCatalogo: number, idRegistro: number): Observable<CatalogoResponse> {
    return this.ejecutarAccionCatalogo(4, idCatalogo, { Id: idRegistro });
  }

  // Método para depuración
  debugCatalogo(idCatalogo: number): void {
    this.obtenerCatalogo(idCatalogo).subscribe({
      next: (data) => {
        console.log('=== DEBUG CATÁLOGO ===');
        console.log('ID Catálogo:', idCatalogo);
        console.log('Número de registros:', data.length);
        if (data.length > 0) {
          console.log('Primer registro:', data[0]);
          console.log('Campos del primer registro:', Object.keys(data[0]));
        }
        console.log('=== FIN DEBUG ===');
      },
      error: (err) => {
        console.error('Error en debug:', err);
      }
    });
  }
}