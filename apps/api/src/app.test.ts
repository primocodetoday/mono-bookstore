import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { AppModule } from './app.module';

describe('catalog and orders', () => {
  let app: INestApplication;
  let mongo: MongoMemoryServer;

  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    process.env.DB_URL = mongo.getUri();
    process.env.FRONT_HOST = 'http://localhost:8000';
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api/v1');
    await app.init();
  }, 60000);

  afterAll(async () => {
    await app.close();
    await mongo.stop();
  });

  async function createBook(title: string, price: number) {
    const response = await request(app.getHttpServer()).post('/api/v1/books').send({
      title,
      author: 'Autor',
      cover_url: 'http://covers.example/book.jpg',
      pages: 100,
      price,
      currency: 'PLN',
    });
    expect(response.status).toBe(201);
    return response.body as { _id: string; price: number };
  }

  it('returns ten books per page and the total', async () => {
    for (let index = 0; index < 12; index += 1) {
      await createBook(`Tytuł ${index}`, 10 + index);
    }
    const response = await request(app.getHttpServer()).get('/api/v1/books?page=2');
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
    expect(response.body.metadata).toEqual({
      page: 2,
      records_per_page: 10,
      total_records: 12,
    });
  });

  it('stores an order and rejects a bad code', async () => {
    const book = await createBook('Do koszyka', 20.99);
    const ok = await request(app.getHttpServer())
      .post('/api/v1/orders')
      .send({
        order: [{ _id: book._id, quantity: 1 }],
        first_name: 'Anna',
        last_name: 'Kowalska',
        city: 'Kraków',
        zip_code: '30-001',
      });
    expect(ok.status).toBe(201);
    expect(ok.body.message).toBe('New order added');

    const bad = await request(app.getHttpServer())
      .post('/api/v1/orders')
      .send({
        order: [{ _id: book._id, quantity: 1 }],
        first_name: 'Anna',
        last_name: 'Kowalska',
        city: 'Kraków',
        zip_code: '30001',
      });
    expect(bad.status).toBe(400);
    expect(bad.body.message).toBe('yup.invalid_zip_code');
  });
});
