import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { BooksModule } from './books/book.module';
//nest funciona encima de express
@Module({
  imports: [ProductsModule, BooksModule],
  controllers: [AppController], //solo manda y recibe respuestas
  providers: [AppService],
})
export class AppModule {}
