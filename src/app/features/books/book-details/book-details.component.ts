import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../../../Core/services/book.service';
import { BorrowService } from '../../../Core/services/borrow.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.css'
})
export class BookDetailsComponent implements OnInit {
  book: any = null;
  isLoading = false;
  message = '';
  messageType = '';

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private borrowService: BorrowService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadBook(+id);
  }

  loadBook(id: number) {
    this.isLoading = true;
    this.bookService.getBookById(id).subscribe({
      next: (book) => {
        this.book = book;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  borrowBook() {
    this.isLoading = true;
    this.borrowService.borrowBook(this.book.id).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.message = `Book borrowed successfully! Due date: ${new Date(response.dueDate).toLocaleDateString()}`;
        this.messageType = 'success';
        this.book.isAvailable = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.message = err.error || 'Failed to borrow book';
        this.messageType = 'danger';
      }
    });
  }
}
