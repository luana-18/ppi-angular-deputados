import { inject, Injectable } from '@angular/core';
import { Deputado } from './deputado';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DeputadoService {
  buscarPorPartido(siglaPartido: string): Observable<any> {
    let params = new HttpParams()
      .set('siglaPartido', siglaPartido)
      .set('ordem', 'ASC')
      .set('ordenarPor', 'nome');

    return this.http.get(`${this.APIURL}/deputados`, { params: params });
  }

  private http = inject(HttpClient)
  APIURL = 'https://dadosabertos.camara.leg.br/api/v2'
  private deputados: Deputado[] = [];

  obterDeputados(): Observable<any> {
    return this.http.get(
      `${this.APIURL}/deputados?ordem=ASC&ordenarPor=nome`)
  }


  @param siglaPartido: any

  obterDeputadosPorPartido(siglaPartido: string): Observable<any> {

    let params = new HttpParams()
      .set('siglaPartido', siglaPartido)
      .set('ordem', 'ASC')
      .set('ordenarPor', 'nome');

    return this.http.get(
      `${this.APIURL}/deputados`,
      { params: params }
    );
  }

  obterDeputadoPorNome(nome: string) {
  }

  obterDespesasDeputado(idDep: number) {
  }
}

function param(target: DeputadoService, propertyKey: 'siglaPartido'): void {
  throw new Error('Function not implemented.');
}
