import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chao-fabrica',
  templateUrl: './chao-fabrica.html',
  styleUrls: ['./chao-fabrica.css'],
  standalone: false
})
export class ChaoFabrica implements AfterViewInit {

  @ViewChild('scannerInput') scannerInput!: ElementRef<HTMLInputElement>;

  operadorLogado = false;
  operadorCodigo = '';

  opIniciada = false;
  opCodigo = '';

  constructor(private router: Router) {}

  ngAfterViewInit() {
    this.focusInput();
  }

  focusInput() {
    this.scannerInput?.nativeElement.focus();
  }

  onScan(valor: string) {
    valor = valor.trim();
    if (!valor) return;

    if (!this.operadorLogado) {
      this.loginOperador(valor);
      return;
    }

    if (!this.opIniciada) {
      this.iniciarOp(valor);
      return;
    }
  }

  loginOperador(codigo: string) {
    this.operadorCodigo = codigo;
    this.operadorLogado = true;
  }

  iniciarOp(codigo: string) {
    this.opCodigo = codigo;
    this.opIniciada = true;
  }

  // Função para redirecionar ao login do admin
  irLogin() {
    this.router.navigate(['/login']);
  }
}