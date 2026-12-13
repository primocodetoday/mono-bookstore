import 'reflect-metadata';

import { NestFactory } from '@nestjs/core';
import { getModelToken } from '@nestjs/mongoose';
import { readdirSync } from 'fs';
import { Model } from 'mongoose';
import { join } from 'path';

import { AppModule } from './app.module';
import { Book } from './books/book.schema';

const catalog: Array<[string, string]> = [
  ['Bajki na dobranoc', 'Anna Nowak'],
  ['Zeszyt ćwiczeń', 'Piotr Lewandowski'],
  ['Opowieści z podwórka', 'Maria Wójcik'],
  ['Atlas przyrody', 'Ewa Kamińska'],
  ['Pierwsze czytanki', 'Jan Zieliński'],
  ['Świat liczb', 'Helena Adamska'],
  ['Dawne miasta', 'Tomasz Wiśniewski'],
  ['Notatki z podróży', 'Karolina Dąbrowska'],
  ['Słownik obrazkowy', 'Marek Jankowski'],
  ['Wiersze dla dzieci', 'Zofia Kaczmarek'],
  ['Zbiór zagadek', 'Adam Pawlak'],
  ['Historia rodziny', 'Joanna Michalska'],
];

export async function sampleBooks() {
  const dir = join(__dirname, '..', 'public', 'images', 'cover', 'book');
  const files = readdirSync(dir)
    .filter((name) => name.endsWith('.jpg'))
    .sort();
  return files.slice(0, catalog.length).map((file, index) => {
    const [title, author] = catalog[index] ?? [`Pozycja ${index + 1}`, `Autor ${index + 1}`];
    return {
      title,
      author,
      cover_url: `/static/cover/book/${file}`,
      pages: 120 + index * 17,
      price: Number((19.99 + index).toFixed(2)),
      currency: 'PLN',
    };
  });
}

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] });
  try {
    const books = app.get<Model<Book>>(getModelToken(Book.name));
    const count = await books.countDocuments();
    if (count === 0) {
      const rows = await sampleBooks();
      await books.insertMany(rows);
    }
  } finally {
    await app.close();
  }
}

void seed();
