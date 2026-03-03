import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // 👈 import Router
import { MaquinasService, Maquina } from '../../services/maquinas.service';

@Component({
  selector: 'app-maquinas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './maquinas.html',
  styleUrls: ['./maquinas.css']
})
export class Maquinas implements OnInit {

  maquinas: Maquina[] = [];
  novaMaquina = '';
  editandoId: number | null = null;
  nomeEdicao = '';
  carregando = false;

  constructor(
    private maquinasService: MaquinasService,
    private cd: ChangeDetectorRef,
    private router: Router // 👈 injetamos Router
  ) {}

  ngOnInit(): void {
    this.carregarMaquinas();
  }

  carregarMaquinas(): void {
    this.carregando = true;
    this.maquinasService.listar().subscribe({
      next: res => {
        this.maquinas = res;
        this.carregando = false;
        this.cd.detectChanges();
      },
      error: () => {
        this.carregando = false;
        alert('Erro ao carregar máquinas');
      }
    });
  }

  cadastrar(): void {
    if (!this.novaMaquina.trim()) return;

    this.maquinasService.cadastrar(this.novaMaquina).subscribe({
      next: () => {
        this.novaMaquina = '';
        this.carregarMaquinas();
      },
      error: () => alert('Erro ao cadastrar máquina')
    });
  }

  editar(maquina: Maquina): void {
    this.editandoId = maquina.id;
    this.nomeEdicao = maquina.nome;
  }

  salvarEdicao(id: number): void {
    if (!this.nomeEdicao.trim()) return;

    this.maquinasService.editar(id, this.nomeEdicao).subscribe({
      next: () => {
        this.editandoId = null;
        this.nomeEdicao = '';
        this.carregarMaquinas();
      },
      error: () => alert('Erro ao editar máquina')
    });
  }

  excluir(id: number): void {
    if (!confirm('Deseja excluir esta máquina?')) return;

    this.maquinasService.excluir(id).subscribe({
      next: () => {
        this.maquinas = this.maquinas.filter(m => m.id !== id);
        this.cd.detectChanges();
      },
      error: () => alert('Erro ao excluir máquina')
    });
  }

  cancelar(): void {
    this.editandoId = null;
    this.nomeEdicao = '';
  }

  // 👇 Função para voltar pro Dashboard
  voltarDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}