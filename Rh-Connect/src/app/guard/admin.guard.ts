import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    // Só deixa passar se for admin
    if (this.auth.isAdmin()) {
      return true;
    }

    // Se não for admin, manda para o painel de vagas
    this.router.navigate(['/vagas']);
    return false;
  }
}
