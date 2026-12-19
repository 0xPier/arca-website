import { test, expect } from '@playwright/test';

test.describe('conversion pages', () => {
  test('homepage: primary CTA is above the fold and leads to the contact page', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Meno ore sulle attività ripetitive, più capacità operativa.'
    );

    const primaryCta = page.getByRole('link', { name: 'Prenota una call di 30 minuti' }).first();
    await expect(primaryCta).toBeVisible();
    await expect(primaryCta).toBeInViewport();
    await expect(primaryCta).toHaveAttribute('href', '/contatti');
  });

  test('homepage: services, transparent pricing, anonymized case and FAQ are rendered', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('a[href="/diagnosi-ai"]').first()).toBeVisible();
    await expect(page.locator('a[href="/workflow-ai"]').first()).toBeVisible();
    await expect(page.locator('a[href="/ai-privata-locale"]').first()).toBeVisible();

    const main = page.locator('main');
    await expect(main).toContainText('€3.500');
    await expect(main).toContainText('€5.000');
    await expect(main).toContainText('€8.000');
    await expect(main).toContainText('€20.000');
    await expect(main).toContainText('tre persone');

    // The case study stays anonymized — the client's name must not appear.
    await expect(main).not.toContainText('Casa del Rattan');

    // The retired ebook purchase must not be in the primary journey.
    await expect(main).not.toContainText('Acquista');
    await expect(page.locator('a[href*="/api/checkout"]')).toHaveCount(0);

    await page.getByText('Serve un reparto IT interno?').click();
    await expect(
      page.getByText('No. I flussi girano su strumenti configurati da Arca')
    ).toBeVisible();
  });

  test('service pages render their approved offer', async ({ page }) => {
    const pages = [
      {
        path: '/diagnosi-ai',
        heading: "Diagnosi AI operativa: capire dove l'AI conviene, prima di investire.",
        price: '€3.500',
      },
      {
        path: '/workflow-ai',
        heading: 'Sprint di implementazione: un flusso in produzione, con risultati verificabili.',
        price: 'da €8.000 a €20.000',
      },
      {
        path: '/ai-privata-locale',
        heading: 'AI privata o locale: dati sotto controllo quando il cloud non basta.',
        price: 'KMS europeo',
      },
    ];

    for (const entry of pages) {
      await page.goto(entry.path);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.heading);
      await expect(page.locator('main')).toContainText(entry.price);
      await expect(page.getByRole('link', { name: 'Prenota una call di 30 minuti' }).first()).toHaveAttribute(
        'href',
        '/contatti'
      );
    }
  });

  test('contact page: qualification form, next steps, no sticky CTA', async ({ page }) => {
    await page.goto('/contatti');

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Il primo passo: una call di 30 minuti.');
    await expect(page.getByLabel('Nome e cognome')).toBeVisible();
    await expect(page.getByLabel('Azienda')).toBeVisible();
    await expect(page.getByLabel('Email di lavoro')).toBeVisible();
    await expect(page.getByLabel('Dimensione del team')).toBeVisible();
    await expect(page.getByLabel('Qual è il lavoro che si ripete più spesso?')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Invia la richiesta' })).toBeVisible();
    await expect(page.getByText('Cosa succede dopo')).toBeVisible();
    await expect(page.locator('.sticky-cta')).toHaveCount(0);
  });

  test('mobile homepage does not overflow horizontally and keeps the sticky CTA', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await expect(page.locator('.sticky-cta')).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
