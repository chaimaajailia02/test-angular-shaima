import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { JardinChaima } from '../models/jardin-chaima.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class JardinChaimaService {

  private url = "http://localhost:3000/jardins";

  constructor(private http: HttpClient) {}

  // CREATE
  addJardinChaima(jardin: JardinChaima): Observable<JardinChaima> {
    return this.http.post<JardinChaima>(this.url, jardin)
      .pipe(
        catchError(this.handleError)
      );
  }

  // READ ALL
  getAllJardinsChaima(): Observable<JardinChaima[]> {
    return this.http.get<JardinChaima[]>(this.url)
      .pipe(
        catchError(this.handleError)
      );
  }

  // READ BY ID
  getJardinChaimaById(id: string): Observable<JardinChaima> {
    return this.http
      .get<{ success: boolean; jardin: JardinChaima }>(`${this.url}/${id}`)
      .pipe(
        map(response => response.jardin),
        catchError(this.handleError)
      );
  }
  // UPDATE
  updateJardinChaima(id: string, jardin: JardinChaima): Observable<JardinChaima> {
    return this.http.put<JardinChaima>(`${this.url}/${id}`, jardin)
      .pipe(
        catchError(this.handleError)
      );
  }

  // DELETE
  deleteJardinChaima(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Gestion d'erreur
  private handleError(error: any) {
    console.error("Erreur API JardinChaima :", error);
    return throwError(() => new Error("Erreur serveur, veuillez réessayer."));
  }
}