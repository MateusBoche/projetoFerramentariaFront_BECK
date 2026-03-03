import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Produto {
  id: number;
  nome: string;
  codigo: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private apiUrl = 'http://localhost:8081/api/produto'; // ajuste se seu backend estiver em outra porta

  constructor(private http: HttpClient) {}

  // Listar todos os produtos
  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>(`${this.apiUrl}/listar`);
  }

  // Cadastrar um produto
  cadastrar(nome: string): Observable<Produto> {
    return this.http.post<Produto>(`${this.apiUrl}/cadastrar`, null, { params: { nome } });
  }

  // Editar produto
  editar(id: number, nome: string): Observable<Produto> {
    return this.http.put<Produto>(`${this.apiUrl}/editar/${id}`, null, { params: { nome } });
  }

  // Excluir produto
  excluir(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/excluir/${id}`);
  }
}