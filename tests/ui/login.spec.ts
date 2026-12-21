import { test, expect } from '@playwright/test';
import { LoginPage } from '../../page-objects/LoginPage';
test.describe('Login', () => {
  test('valid user reaches inventory', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
  });
  test('locked user sees error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('locked_out_user', 'secret_sauce');
    await login.expectError('locked out');
  });
});
