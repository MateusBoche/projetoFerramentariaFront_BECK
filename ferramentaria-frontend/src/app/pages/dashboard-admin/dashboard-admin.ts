import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-admin',
  templateUrl: './dashboard-admin.html',
  styleUrls: ['./dashboard-admin.css']
})
export class DashboardAdmin {

  constructor(private router: Router) {}

  navegar(rota: string): void {
    this.router.navigate([rota]);
  }

  logout(): void {
    // remove dados de autenticação
    localStorage.clear();
    sessionStorage.clear();

    // redireciona para login
    this.router.navigate(['/login']);
  }
}