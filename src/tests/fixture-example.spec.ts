import { test, expect } from '../fixtures/authFixture';

test.describe('Tests Using Custom Fixture', () => {
  test('should be on inventory page after authentication', async ({ authenticatedPage }) => {
    await expect(authenticatedPage).toHaveURL(/inventory/);

    const inventoryContainer = authenticatedPage.locator('[data-test="inventory-container"]');
    await expect(inventoryContainer).toBeVisible();
  });

  test('should verify products are displayed', async ({ authenticatedPage }) => {
    const products = authenticatedPage.locator('.inventory_item');
    await expect(products).toHaveCount(6);
  });

  test('should add product to cart', async ({ authenticatedPage }) => {
    const addToCartButton = authenticatedPage.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await addToCartButton.click();

    const cartBadge = authenticatedPage.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('should navigate to cart', async ({ authenticatedPage }) => {
    const cartIcon = authenticatedPage.locator('.shopping_cart_link');
    await cartIcon.click();

    await expect(authenticatedPage).toHaveURL(/cart/);
  });
});
