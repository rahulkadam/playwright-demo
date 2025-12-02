import { test, expect } from '@playwright/test';

test.describe('API Testing Examples', () => {
  const baseURL = 'https://jsonplaceholder.typicode.com';

  test('should fetch user data', async ({ request }) => {
    const response = await request.get(`${baseURL}/users/1`);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('name');
    expect(data).toHaveProperty('email');
    expect(data.id).toBe(1);
  });

  test('should create a new post', async ({ request }) => {
    const newPost = {
      title: 'Test Post',
      body: 'This is a test post body',
      userId: 1,
    };

    const response = await request.post(`${baseURL}/posts`, {
      data: newPost,
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);

    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data.title).toBe(newPost.title);
    expect(data.body).toBe(newPost.body);
  });

  test('should update a post', async ({ request }) => {
    const updatedPost = {
      title: 'Updated Title',
      body: 'Updated body',
      userId: 1,
    };

    const response = await request.put(`${baseURL}/posts/1`, {
      data: updatedPost,
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.title).toBe(updatedPost.title);
  });

  test('should delete a post', async ({ request }) => {
    const response = await request.delete(`${baseURL}/posts/1`);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });

  test('should validate response headers', async ({ request }) => {
    const response = await request.get(`${baseURL}/users/1`);

    const headers = response.headers();
    expect(headers['content-type']).toContain('application/json');
  });

  test('should fetch multiple users', async ({ request }) => {
    const response = await request.get(`${baseURL}/users`);

    expect(response.ok()).toBeTruthy();

    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
  });

  test('should handle error responses', async ({ request }) => {
    const response = await request.get(`${baseURL}/users/9999`);

    expect(response.status()).toBe(404);
  });
});
