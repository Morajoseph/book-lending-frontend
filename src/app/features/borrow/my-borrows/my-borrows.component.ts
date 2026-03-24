import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BorrowService } from '../../../Core/services/borrow.service';

@Component({
  selector: 'app-my-borrows',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-borrows.component.html',
  styleUrl: './my-borrows.component.css'
})
export class MyBorrowsComponent implements OnInit {
  borrows: any[] = [];
  isLoading = false;
  message = '';
  messageType = '';

  constructor(private borrowService: BorrowService) {}

  ngOnInit() {
    this.loadBorrows();
  }

  loadBorrows() {
    this.isLoading = true;
    this.borrowService.getMyBorrows().subscribe({
      next: (borrows) => {
        this.borrows = borrows;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  returnBook(borrowId: number) {
    this.isLoading = true;
    this.borrowService.returnBook(borrowId).subscribe({
      next: () => {
        this.message = 'Book returned successfully';
        this.messageType = 'success';
        this.loadBorrows();
      },
      error: (err) => {
        this.isLoading = false;
        this.message = err.error || 'Failed to return book';
        this.messageType = 'danger';
      }
    });
  }

  isOverdue(dueDate: string): boolean {
    return new Date(dueDate) < new Date();
  }
}