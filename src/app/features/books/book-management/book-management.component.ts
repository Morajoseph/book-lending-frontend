import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BookService } from '../../../Core/services/book.service';

@Component({
  selector: 'app-book-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book-management.component.html',
  styleUrl: './book-management.component.css'
})
export class BookManagementComponent implements OnInit {
  books: any[] = [];
  isLoading = false;
  message = '';
  messageType = '';

  showForm = false;
  isEditing = false;
  selectedBookId: number | null = null;

  bookForm = {
    title: '',
    author: '',
    isbn: ''
  };

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.isLoading = true;
    this.bookService.getAllBooks().subscribe({
      next: (books) => {
        this.books = books;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  openAddForm() {
    this.showForm = true;
    this.isEditing = false;
    this.bookForm = { title: '', author: '', isbn: '' };
  }

  openEditForm(book: any) {
    this.showForm = true;
    this.isEditing = true;
    this.selectedBookId = book.id;
    this.bookForm = { title: book.title, author: book.author, isbn: book.isbn };
  }

  closeForm() {
    this.showForm = false;
    this.bookForm = { title: '', author: '', isbn: '' };
  }

  saveBook() {
    this.isLoading = true;
    if (this.isEditing && this.selectedBookId) {
      this.bookService.updateBook(this.selectedBookId, this.bookForm).subscribe({
        next: () => {
          this.message = 'Book updated successfully';
          this.messageType = 'success';
          this.closeForm();
          this.loadBooks();
        },
        error: () => {
          this.message = 'Failed to update book';
          this.messageType = 'danger';
          this.isLoading = false;
        }
      });
    } else {
      this.bookService.createBook(this.bookForm).subscribe({
        next: () => {
          this.message = 'Book added successfully';
          this.messageType = 'success';
          this.closeForm();
          this.loadBooks();
        },
        error: () => {
          this.message = 'Failed to add book';
          this.messageType = 'danger';
          this.isLoading = false;
        }
      });
    }
  }

  deleteBook(id: number) {
    if (confirm('Are you sure you want to delete this book?')) {
      this.bookService.deleteBook(id).subscribe({
        next: () => {
          this.message = 'Book deleted successfully';
          this.messageType = 'success';
          this.loadBooks();
        },
        error: () => {
          this.message = 'Failed to delete book';
          this.messageType = 'danger';
        }
      });
    }
  }
}