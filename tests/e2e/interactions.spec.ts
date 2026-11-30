import { test, expect, type Page } from '@playwright/test';

/** Returns the deepest focused element (through shadow roots) as a short descriptor. */
const focused = (p: Page) =>
  p.evaluate(() => {
    let el: Element | null = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    const host = (el?.getRootNode() as ShadowRoot)?.host;
    return { tag: el?.localName, host: host?.localName ?? null, text: (host ?? el)?.textContent?.trim().slice(0, 40), role: el?.getAttribute('role') };
  });

test.describe('gallery interactions', () => {
  test.beforeEach(async ({ page }) => page.goto('/components.html'));

  test('tabs: arrow keys move selection and show the matching panel', async ({ page }) => {
    const tabs = page.locator('ds-tabs[label="Underline tabs"]');
    await tabs.locator('ds-tab[value=overview]').click();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.locator('ds-tab[value=members]')).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.locator('ds-tab-panel[value=members]')).toBeVisible();
    await expect(tabs.locator('ds-tab-panel[value=overview]')).toBeHidden();
    await page.keyboard.press('End');
    // the last tab is disabled, so End lands on Billing
    await expect(tabs.locator('ds-tab[value=billing]')).toHaveAttribute('aria-selected', 'true');
  });

  test('menu: opens with the keyboard, arrows move, Escape returns focus to the trigger', async ({ page }) => {
    const menu = page.locator('ds-menu[label=Actions]');
    await menu.locator('ds-button[slot=trigger]').focus();
    await page.keyboard.press('Enter');
    await expect(menu).toHaveAttribute('open', '');
    await expect.poll(async () => (await focused(page)).text).toContain('Profile');
    await page.keyboard.press('ArrowDown');
    await expect.poll(async () => (await focused(page)).text).toContain('Settings');
    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveAttribute('open', '');
    expect((await focused(page)).host).toBe('ds-button');
  });

  test('dialog: opens modally, Escape closes it and focus returns', async ({ page }) => {
    await page.locator('#open-dialog').click();
    const dialog = page.locator('#dlg');
    await expect(dialog).toHaveAttribute('open', '');
    await page.keyboard.press('Escape');
    await expect(dialog).not.toHaveAttribute('open', '');
    expect((await focused(page)).text).toContain('Open dialog');
  });

  test('radio group: arrow keys select the next option', async ({ page }) => {
    const group = page.locator('ds-radio-group[name=msgs]');
    await group.locator('ds-radio[value=dm]').focus();
    await page.keyboard.press('ArrowDown');
    await expect(group).toHaveAttribute('value', 'none');
    await expect(group.locator('ds-radio[value=none]')).toHaveAttribute('aria-checked', 'true');
  });

  test('form: custom elements participate in native form submission and reset', async ({ page }) => {
    await page.locator('ds-input[name=email]').locator('input').fill('ada@acme.design');
    await page.locator('ds-select[name=role]').locator('select').selectOption('member');
    await page.locator('#demo-form ds-button[type=submit]').click();
    const out = page.locator('#form-out');
    await expect(out).toContainText('email=ada@acme.design');
    await expect(out).toContainText('role=member');
    await expect(out).toContainText('n=product');
    await expect(out).toContainText('msgs=dm');
    await expect(out).toContainText('public=on');
    await page.locator('#demo-form ds-button[type=reset]').click();
    await expect(page.locator('ds-input[name=email]').locator('input')).toHaveValue('');
  });

  test('checkbox: Space toggles it', async ({ page }) => {
    const cb = page.locator('ds-checkbox[value=digest]');
    await cb.locator('input').focus();
    await page.keyboard.press('Space');
    await expect(cb).toHaveAttribute('checked', '');
  });

  test('password reveal toggle exposes its pressed state', async ({ page }) => {
    const toggle = page.locator('ds-input[type=password]').getByRole('button', { name: 'Show password' });
    await toggle.click();
    await expect(page.locator('ds-input[type=password]').getByRole('button', { name: 'Hide password' })).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('team page', () => {
  test('invite flow validates, closes the dialog and shows a toast', async ({ page }) => {
    await page.goto('/index.html');
    await page.locator('#invite').click();
    await page.locator('#send').click();
    await expect(page.locator('ds-input[name=email]').getByText('Enter a valid email address.')).toBeVisible();
    await expect(page.locator('ds-input[name=email] input')).toHaveAttribute('aria-invalid', 'true');
    await page.locator('ds-input[name=email] input').fill('new@acme.design');
    await page.locator('#send').click();
    await expect(page.locator('#invite-dialog')).not.toHaveAttribute('open', '');
    await expect(page.locator('ds-toast')).toContainText('Invitation sent');
  });

  test('sortable header updates aria-sort', async ({ page }) => {
    await page.goto('/index.html');
    const table = page.locator('ds-data-table');
    await table.getByRole('button', { name: /Name/ }).click();
    await expect(table.locator('th[aria-sort=ascending]')).toHaveCount(1);
    await table.getByRole('button', { name: /Name/ }).click();
    await expect(table.locator('th[aria-sort=descending]')).toHaveCount(1);
  });

  test('theme levers retheme the page through data attributes', async ({ page }) => {
    await page.goto('/index.html');
    const bg = () => page.evaluate(() => getComputedStyle(document.querySelector('ds-app-shell')!).backgroundColor);
    const light = await bg();
    await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
    expect(await bg()).not.toBe(light);
  });
});
