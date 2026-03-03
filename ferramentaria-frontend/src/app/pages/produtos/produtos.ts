import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProdutoService, Produto } from '../../services/produto.service';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './produtos.html',
  styleUrls: ['./produtos.css']
})
export class Produtos implements OnInit {

  produtos: Produto[] = [];
  novoProduto = '';
  editandoId: number | null = null;
  nomeEdicao = '';
  carregando = false;

  constructor(
    private produtoService: ProdutoService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarProdutos(); // carrega ao abrir a tela
  }

  // Carregar lista completa
  carregarProdutos(): void {
    this.carregando = true;

    this.produtoService.listar().subscribe({
      next: res => {
        this.produtos = res;
        this.carregando = false;
        this.cd.detectChanges(); // força atualização da view
      },
      error: () => {
        this.carregando = false;
        alert('Erro ao carregar produtos');
      }
    });
  }

  // Cadastro de produto
  cadastrar(): void {
    if (!this.novoProduto.trim()) return;

    this.produtoService.cadastrar(this.novoProduto).subscribe({
      next: () => {
        this.novoProduto = '';
        this.carregarProdutos(); // atualiza lista instantaneamente
      },
      error: () => alert('Erro ao cadastrar produto')
    });
  }

  // Iniciar edição
  editar(produto: Produto): void {
    this.editandoId = produto.id;
    this.nomeEdicao = produto.nome;
  }

  // Salvar edição
  salvarEdicao(id: number): void {
    if (!this.nomeEdicao.trim()) return;

    this.produtoService.editar(id, this.nomeEdicao).subscribe({
      next: () => {
        this.editandoId = null;
        this.nomeEdicao = '';
        this.carregarProdutos(); // atualiza lista instantaneamente
      },
      error: () => alert('Erro ao editar produto')
    });
  }

  // Excluir produto
  excluir(id: number): void {
    if (!confirm('Deseja excluir este produto?')) return;

    this.produtoService.excluir(id).subscribe({
      next: () => {
        this.produtos = this.produtos.filter(p => p.id !== id);
        this.cd.detectChanges(); // força atualizar a view
      },
      error: () => alert('Erro ao excluir produto')
    });
  }

  // Cancelar edição
  cancelar(): void {
    this.editandoId = null;
    this.nomeEdicao = '';
  }

  // Voltar para dashboard
  voltar(): void {
    this.router.navigate(['/dashboard']);
  }
}