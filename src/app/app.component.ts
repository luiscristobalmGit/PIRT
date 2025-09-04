import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false
})
export class AppComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async ngOnInit() {
    // Esperar la inicialización del estado y suscribirse
    this.authService.isAuthenticated().subscribe(async isAuth => {
      if (!isAuth) {
        await this.router.navigate(['/login']);
      }
    });
  }
}
