import { test, expect } from '@playwright/test';

test.describe('site shell', () => {
  test('desktop header shows brand, nav links and primary CTA', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const header = page.locator('[data-site-header]');
    await expect(header).toBeVisible();
    await expect(header.getByRole('link', { name: 'Arca, torna alla home' })).toBeVisible();
    await expect(header.getByRole('link', { name: 'Cosa fa Arca' })).toBeVisible();
    await expect(header.getByRole('link', { name: 'Casi' })).toBeVisible();
    await expect(header.getByRole('link', { name: 'Risorse' })).toBeVisible();
    await expect(header.getByRole('link', { name: 'Prenota una call' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Apri il menu' })).toBeHidden();
  });

  test('mobile menu opens and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const toggle = page.locator('[data-menu-toggle]');
    await expect(toggle).toHaveAccessibleName('Apri il menu');
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveAccessibleName('Chiudi il menu');

    const primaryNav = page.getByRole('navigation', { name: 'Navigazione principale' });
    await expect(primaryNav.getByRole('link', { name: 'Casi' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAccessibleName('Apri il menu');
    await expect(primaryNav).toBeHidden();
  });

  test('footer exposes contacts and legal links; mobile sticky CTA is shown', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const footer = page.locator('footer.site-footer');
    await expect(footer.getByRole('link', { name: 'info@arca-ai.it' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy');
    await expect(page.locator('.sticky-cta')).toBeVisible();
  });

  test('skip link exists and unknown routes render inside the shell', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Vai al contenuto' })).toBeAttached();

    await page.goto('/pagina-che-non-esiste');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Questa pagina non esiste');
    await expect(page.locator('[data-site-header]')).toBeVisible();
    await expect(page.locator('footer.site-footer')).toBeVisible();
  });
});
