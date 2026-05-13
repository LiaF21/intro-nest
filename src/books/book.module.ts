import { Module } from '@nestjs/common';
import { BooksService } from './book.service';
import { BooksController } from './books.controller';

@Module({
  controllers: [BooksController],
  providers: [BooksService],
})
export class BooksModule {}
