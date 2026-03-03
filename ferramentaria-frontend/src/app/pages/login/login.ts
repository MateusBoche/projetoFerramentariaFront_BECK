import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: false
})
export class Login {

  usuario = '';
  senha = '';
  erro = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private authService: AuthService
  ) {}

  login(): void {
    if (!this.usuario || !this.senha) {
      this.erro = true;
      return;
    }

    const payload = {
      usuario: this.usuario,
      senha: this.senha
    };

    this.http.post<string>(
      'http://localhost:8081/admin/login',
      payload,
      {
        headers: { 'Content-Type': 'application/json' },
        observe: 'body',
        responseType: 'text' as 'json'
      }
    ).subscribe({
      next: (res) => {
        console.log('Resposta do backend:', res);

        if (res === 'Login OK') {
          this.erro = false;

          // 🔐 LIBERA O AUTH GUARD
          this.authService.login('ok'); // temporário

          this.router.navigate(['/dashboard']);
        } else {
          this.erro = true;
        }
      },
      error: (err) => {
        console.error('Erro HTTP:', err);
        this.erro = true;
      }
    });
  }
}