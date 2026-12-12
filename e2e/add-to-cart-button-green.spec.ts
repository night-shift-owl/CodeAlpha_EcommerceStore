import { test, expect } from '@playwright/test';

function isGreen(color: string): boolean {
  const m = color.match(/rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!m) return false;
  const r = Number(m[1]);
  const g = Number(m[2]);
  const b = Number(m[3]);
  return g > r && g > b && g >= 100;
}

const addToCartButtons = (page) =>
  page.locator('button, [role="button"]').filter({ hasText: /add to cart/i });

test.describe('Add to cart button', () => {
  for (const [name, viewport] of [
    ['desktop', { width: 1280, height: 720 }],
    ['phone', { width: 375, height: 812 }],
  ]) {
    test(`uses a green background color on ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/');
      const buttons = addToCartButtons(page);
      await expect(buttons.first()).toBeVisible();
      const count = await buttons.count();
      for (let i = 0; i < count; i++) {
        const background = await buttons.nth(i).evaluate(
          (el) => getComputedStyle(el).backgroundColor
        );
        expect(isGreen(background)).toBe(true);
      }
    });
  }
});
