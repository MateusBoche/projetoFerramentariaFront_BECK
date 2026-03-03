import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OperadorService {

  private API = 'http://localhost:8080/operadores';

  constructor(private http: HttpClient) {}

  cadastrar(operador: any): Observable<any> {
    return this.http.post(this.API, operador);
  }

  listar(): Observable<any[]> {
    return this.http.get<any[]>(this.API);
  }

  scan(codigoBarra: string): Observable<string> {
    return this.http.post(
      `${this.API}/scan`,
      { codigoBarra },
      { responseType: 'text' }
    );
  }
}