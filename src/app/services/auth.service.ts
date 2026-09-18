import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom, Observable, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

export interface LoginResponse {
  token: string;
  username: string;
  rol: string;
  idUsuario: number;
}

export interface UsuarioBusqueda {
  id: number;
  cuenta: string;
  encontrado: boolean;
  activo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly AUTH_API_URL = environment.authApiUrl;
  private authState = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router,
    private jwtHelper: JwtHelperService
  ) {
    this.checkAuthState();
  }

  private checkAuthState(): void {
    const token = localStorage.getItem('auth_token');
    this.authState.next(!!token && !this.jwtHelper.isTokenExpired(token));
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  getCurrentAccount(): string | null {
    return localStorage.getItem('current_account');
  }

  isAuthenticated(): Observable<boolean> {
    return this.authState.asObservable();
  }

  isLoggedIn(): boolean {
    return this.authState.value;
  }

  async login(credentials: { cuenta: string; contrasena: string }): Promise<LoginResponse> {
    const response = await firstValueFrom(
      this.http.post<LoginResponse>(`${this.AUTH_API_URL}/usuarios/validar`, credentials, {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        })
      }).pipe(
        tap(res => {
          localStorage.setItem('auth_token', res.token);
          localStorage.setItem('current_account', res.username);
          this.authState.next(true);
        }),
        catchError(this.handleError)
      )
    );
    return response;
  }

  async obtenerUsuarioPorCuenta(cuenta: string): Promise<{ id: number }> {
    try {
      const response = await firstValueFrom(
        this.http.get<UsuarioBusqueda>(`${this.AUTH_API_URL}/usuarios/buscar?cuenta=${encodeURIComponent(cuenta)}`, {
          headers: new HttpHeaders({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          })
        })
      );
      
      console.log(`Búsqueda usuario ${cuenta}: ID=${response.id}, Encontrado=${response.encontrado}`);
      return { id: response.id };
      
    } catch (error) {
      console.error(`Error al buscar usuario ${cuenta}:`, error);
      return { id: 1 };
    }
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_account');
    this.authState.next(false);
    this.router.navigate(['/login'], { replaceUrl: true });
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Error de autenticación';
    if (error.status === 401) errorMessage = 'Credenciales inválidas';
    else if (error.status === 403) errorMessage = 'Acceso denegado';
    else if (error.status === 0) errorMessage = 'Error de conexión con el servidor';
    else if (error.error?.message) errorMessage = error.error.message;
    return new Observable(subscriber => subscriber.error(new Error(errorMessage)));
  }
}