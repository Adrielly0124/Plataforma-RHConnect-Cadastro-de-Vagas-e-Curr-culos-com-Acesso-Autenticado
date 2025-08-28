import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../service/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    // Verifica se o usuário está logado
    if (!this.auth.isLogado()) {
      this.router.navigate(['/login']);
      return false;
    }

    // Verifica se a rota exige um tipo específico de usuário
    const roles = route.data['roles'] as Array<string>;
    if (roles && roles.length > 0) {
      const usuario = this.auth.usuarioAtual();
      if (!usuario || !roles.includes(usuario.tipo)) {
        // Se não tiver permissão, redireciona
        this.router.navigate(['/vagas']);
        return false;
      }
    }

    return true;
  }
}
