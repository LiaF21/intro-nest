import { Controller, Post, Body, Get, Param, Delete } from '@nestjs/common';
import { BooksService } from './book.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}
  @Post()
  addBook(
    @Body('title') title: string,
    @Body('description') description: string,
    @Body('price') price: number,
    @Body('date') date: string,
  ): any {
    const createdBook = this.booksService.insertBook(
      title,
      description,
      price,
      date,
    );
    return { id: createdBook.id };
  }

  @Get()
  getAllBooks(): any {
    return this.booksService.getBooks();
  }

  @Get(':id')
  getBookById(@Param('id') id: string): any {
    return this.booksService.getBookById(id);
  }

  @Get(':title')
  getBookByTitle(@Param('title') title: string): any {
    return this.booksService.getBookByTitle(title);
  }

  @Delete(':id')
  deleteBook(@Param('id') id: string): any {
    return this.booksService.deleteBook(id);
  }
}
