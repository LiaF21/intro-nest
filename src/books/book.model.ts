export class Book {
  constructor(
    public id: string,
    public title: string,
    public description: string,
    public price: number,
    public createdAt: string,
  ) {
    this.id = id;
    this.description = description;
    this.price = price;
    this.title = title;
    this.createdAt = createdAt;
  }
}
