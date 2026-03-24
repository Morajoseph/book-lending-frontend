import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BorrowService } from '../../../Core/services/borrow.service';

@Component({
  selector: 'app-overdue-books',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './overdue-books.component.html',
  styleUrl: './overdue-books.component.css'
})
export class OverdueBooksComponent implements OnInit {
  overdueBooks: any[] = [];
  isLoading = false;

  constructor(private borrowService: BorrowService) {}

  ngOnInit() {
    this.loadOverdueBooks();
  }

  loadOverdueBooks() {
    this.isLoading = true;
    this.borrowService.getOverdueBooks().subscribe({
      next: (books) => {
        this.overdueBooks = books;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }
  getDaysOverdue(dueDate: string): number {
  const due = new Date(dueDate);
  const today = new Date();
  const diff = today.getTime() - due.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}
}