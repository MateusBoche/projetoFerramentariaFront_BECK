import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Maquina {
  id: number;
  nome: string;
  codigoQr: string;
}

@Injectable({
  providedIn: 'root'
})
export class MaquinasService {

  private apiUrl = 'http://localhost:8081/api/maquina';

  constructor(private http: HttpClient) {}

  listar(): Observable<Maquina[]> {
    const headers = new HttpHeaders({
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache'
    });

    return this.http.get<Maquina[]>(`${this.apiUrl}/listar`, { headers });
  }

  cadastrar(nome: string): Observable<string> {
    return this.http.post(
      `${this.apiUrl}/cadastrar?nome=${nome}`,
      {},
      { responseType: 'text' }
    );
  }

  editar(id: number, nome: string): Observable<string> {
    return this.http.put(
      `${this.apiUrl}/editar/${id}?nome=${nome}`,
      {},
      { responseType: 'text' }
    );
  }

  excluir(id: number): Observable<string> {
    return this.http.delete(
      `${this.apiUrl}/excluir/${id}`,
      { responseType: 'text' }
    );
  }
}