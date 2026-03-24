import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BorrowService {
  private apiUrl = 'https://localhost:7160/api/Borrow';

  constructor(private http: HttpClient) {}

  borrowBook(bookId: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${bookId}`, {});
  }

  returnBook(borrowId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/return/${borrowId}`, {});
  }

  getMyBorrows(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/my-borrows`);
  }

  getOverdueBooks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/overdue`);
  }
}