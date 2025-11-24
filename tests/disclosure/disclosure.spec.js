import { expect, test } from '@playwright/test';

test.describe('<show-hide>', () => {

	test('default component', async ({ page }) => {
		await page.goto('tests/disclosure/default.html');

		// Get the elements
		const btn = page.getByRole('button');
		const content = page.locator('#content');

		// The content is hidden
		await expect(content).not.toBeVisible();

		// The toggle has the correct ARIA
		await expect(btn).toHaveAttribute('aria-expanded', 'false');
		await expect(btn).toHaveAttribute('aria-controls');

		// Clicking the button should show the content
		// and update the [aria-expanded] attribute
		await btn.click();
		await expect(content).toBeVisible();
		await expect(btn).toHaveAttribute('aria-expanded', 'true');

		// Clicking the button again should hide the content
		// and update the [aria-expanded] attribute
		await btn.click();
		await expect(content).not.toBeVisible();
		await expect(btn).toHaveAttribute('aria-expanded', 'false');

		// Focusing on the button and pressing space should show the content
		// and update the [aria-expanded] attribute
		await btn.focus();
		await btn.press(' ');
		await expect(content).toBeVisible();
		await expect(btn).toHaveAttribute('aria-expanded', 'true');

		// Focusing on the button and pressing enter/return should hide the content
		// and update the [aria-expanded] attribute
		await btn.press('Enter');
		await expect(content).not.toBeVisible();
		await expect(btn).toHaveAttribute('aria-expanded', 'false');
	});

});
