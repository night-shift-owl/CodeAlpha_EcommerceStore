import { test, expect } from '@playwright/test';

function isBlue(color: string): boolean {
  const m = color.match(/rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!m) return false;
  const r = Number(m[1]);
  const g = Number(m[2]);
  const b = Number(m[3]);
  return b > r && b > g && b >= 100;
}

const checkoutButtons = (page) =>
  page.locator('button, [role="button"]').filter({ hasText: /checkout/i });

test.describe('Checkout button', () => {
  for (const [name, viewport] of [
    ['desktop', { width: 1280, height: 720 }],
    ['phone', { width: 375, height: 812 }],
  ]) {
    test(`uses a blue background color on ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/');
      const buttons = checkoutButtons(page);
      await expect(buttons.first()).toBeVisible();
      const count = await buttons.count();
      for (let i = 0; i < count; i++) {
        const background = await buttons.nth(i).evaluate(
          (el) => getComputedStyle(el).backgroundColor
        );
        expect(isBlue(background)).toBe(true);
      }
    });
  }
});