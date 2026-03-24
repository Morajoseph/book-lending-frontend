import { Routes } from '@angular/router';
import { AuthGuard } from './Core/guards/auth.guard';
import { AdminGuard } from './Core/guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) },
  { 
    path: 'books', 
    loadComponent: () => import('./features/books/book-list/book-list.component').then(m => m.BookListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'books/:id', 
    loadComponent: () => import('./features/books/book-details/book-details.component').then(m => m.BookDetailsComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'book-management', 
    loadComponent: () => import('./features/books/book-management/book-management.component').then(m => m.BookManagementComponent),
    canActivate: [AuthGuard, AdminGuard]
  },
  { 
    path: 'my-borrows', 
    loadComponent: () => import('./features/borrow/my-borrows/my-borrows.component').then(m => m.MyBorrowsComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'overdue-books', 
    loadComponent: () => import('./features/borrow/overdue-books/overdue-books.component').then(m => m.OverdueBooksComponent),
    canActivate: [AuthGuard, AdminGuard]
  },
  { path: '**', redirectTo: 'books' }
];