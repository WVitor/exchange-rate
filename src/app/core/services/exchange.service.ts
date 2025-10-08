import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment as env } from '../../../environments/environment';
import { catchError, map, Observable, of, throwError } from 'rxjs';

export interface ExchangeHistory {
  date: string;
  open: number;
  close: number;
  high: number;
  low: number;
  diff: number;
}

@Injectable({
  providedIn: 'root'
})
export class ExchangeService {
  private readonly API_URL = env.apiUrl
  private readonly TOKEN = env.token

  constructor(private http: HttpClient) {}

  /**
   * Retorna o câmbio atual (último item do array)
   */
  getCurrentRate(currencyCode: string): Observable<ExchangeHistory> {
    const url = `${this.API_URL}/${currencyCode.toUpperCase()}/1?token=${this.TOKEN}`;
    return env.production ? this.http.get<any[]>(url).pipe(
      map(response => {
        const latest = response[0];

        const close = parseFloat(latest.bid);
        const open = close - parseFloat(latest.varBid); // varBid = close - open
        const high = parseFloat(latest.high);
        const low = parseFloat(latest.low);
        const diff = ((close - open) / open) * 100;

        return {
          date: latest.create_date,
          open,
          close,
          high,
          low,
          diff
        } as ExchangeHistory;
      }),catchError(error => {
        console.error('Erro ao buscar taxa de câmbio:', error);
        return throwError(() => new Error('Falha ao buscar taxa de câmbio.'));
      })
    ) : of(env.dataCurrentMock).pipe(
      map(response => {
        const latest = response[0];

        const close = parseFloat(latest.bid);
        const open = close - parseFloat(latest.varBid);
        const high = parseFloat(latest.high);
        const low = parseFloat(latest.low);
        const diff = ((close - open) / open) * 100;

        return {
          date: latest.create_date,
          open,
          close,
          high,
          low,
          diff
        } as ExchangeHistory;
      })
    );
  }

  /**
   * Retorna o histórico dos últimos 30 dias
   */
  getHistory(currencyCode: string): Observable<any[]> {
    const url = `${this.API_URL}/${currencyCode.toUpperCase()}/30`;
    return env.production ? this.http.get<any[]>(url)
    .pipe(
      map(response => {
        return response.map((item, index, arr) => {
          const close = parseFloat(item.bid);
          const prevClose = index < arr.length - 1 ? parseFloat(arr[index + 1].bid) : close;
          const diff = ((close - prevClose) / prevClose) * 100;

          return {
            date: this.timestampToDate(item.timestamp),
            open: prevClose,
            close: close,
            high: parseFloat(item.high),
            low: parseFloat(item.low),
            diff: diff
          };
        });
      })
    ) : of(env.dataHistoryMock)
    .pipe(
      map(response => {
        return response.map((item, index, arr) => {
          const close = parseFloat(item.bid);
          const prevClose = index < arr.length - 1 ? parseFloat(arr[index + 1].bid) : close;
          const diff = ((close - prevClose) / prevClose) * 100;

          return {
            date: this.timestampToDate(item.timestamp),
            open: prevClose,
            close: close,
            high: parseFloat(item.high),
            low: parseFloat(item.low),
            diff: diff
          };
        });
      })
    )
  }

  // Método auxiliar caso o campo create_date esteja faltando
  private timestampToDate(timestamp: string): string {
    const date = new Date(parseInt(timestamp) * 1000);
    return date.toLocaleDateString('pt-BR'); // ou outro formato desejado
  }
}
