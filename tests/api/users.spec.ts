import { test, expect } from '@playwright/test';
const API = 'https://jsonplaceholder.typicode.com';
test.describe('Users API', () => {
  test('GET /users returns list', async ({ request }) => {
    const res = await request.get(`${API}/users`);
    expect(res.ok()).toBeTruthy();
    const users = await res.json();
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('email');
  });
  test('GET /users/1 returns one user', async ({ request }) => {
    const res = await request.get(`${API}/users/1`);
    expect(res.status()).toBe(200);
    expect((await res.json()).id).toBe(1);
  });
});
