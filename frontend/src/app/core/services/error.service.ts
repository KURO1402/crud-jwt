import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ErrorService {

  private apiUrl = 'http://localhost:3006/errors';

  constructor(private http: HttpClient) {}

  forzarError(): Observable<any> {
    return this.http.get(`${this.apiUrl}/force`);
  }

  obtenerErrores(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}