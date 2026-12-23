import { test, expect } from '@playwright/test';

test.describe('API Testing - JSONPlaceholder @api', () => {

  test('GET - Retrieve posts', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.id).toBe(1);
  });

  test('POST - Create post', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: { title: 'NetBox Test', body: 'API Testing', userId: 1 }
    });
    expect(response.status()).toBe(201);
  });

  test('PUT - Replace post', async ({ request }) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: { id: 1, title: 'Updated', body: 'PUT Test', userId: 1 }
    });
    expect(response.status()).toBe(200);
  });

  test('PATCH - Update post', async ({ request }) => {
    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
      data: { title: 'Patched Title' }
    });
    expect(response.status()).toBe(200);
  });

  test('DELETE - Delete post', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
  });

});
