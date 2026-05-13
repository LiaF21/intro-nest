import { Book } from './book.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class BooksService {
  books: Book[] = [];
  insertBook(title: string, description: string, price: number, date: string) {
    const newBook = new Book(
      new Date().getMilliseconds().toString(),
      title,
      description,
      price,
      date,
    );
    this.books.push(newBook);
    return newBook;
  }
  getBooks() {
    return [...this.books];
  }
  getBookById(id: string) {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return { ...book };
  }
  getBookByTitle(title: string) {
    const book = this.books.find((b) => b.title === title);
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return { ...book };
  }
  deleteBook(id: string) {
    const book = this.getBookById(id);
    this.books = this.books.filter((b) => b.id !== id);
    return book;
  }
}
