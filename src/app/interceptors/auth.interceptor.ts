import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  private readonly excludedEndpoints: string[] = [
    '/login',         // Ajusta si tu endpoint real de login es diferente
    '/registro-app'   // Otro ejemplo de endpoint público
  ];

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('token');

    // Evita agregar el token a los endpoints excluidos
    if (this.isExcluded(req.url)) {
      return next.handle(req);
    }

    if (token) {
      const cloned = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(cloned);
    }

    return next.handle(req);
  }

  private isExcluded(url: string): boolean {
    return this.excludedEndpoints.some(endpoint => url.includes(endpoint));
  }
}
