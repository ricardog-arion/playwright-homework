import { test, expect } from '@playwright/test';
import { NavigationPage } from '../page-objects/navigation-page';

test.beforeEach( async({page}) => {
  await page.goto('/')
})

test.describe('Input Fields', () => {
    let navigationPage: NavigationPage;
    
    test.beforeEach(async ({ page }) => {
        navigationPage = new NavigationPage(page);
        await navigationPage.petTypesPage();
    });

    test('should have title Pet Types', async ({ page }) => {
        await expect(page.getByRole('heading', { name: 'Pet Types' })).toBeVisible();
    });

    test('should allow to click edit on the first pet type', async ({ page }) => {
        await page.getByRole('button', { name: 'Edit' }).first().click();
        await expect(page.getByRole('heading', { name: 'Edit Pet Type' })).toBeVisible();
    });

    test('should allow to edit the name of the first pet type', async ({ page }) => {
        const nameInput = page.getByRole('textbox');
        const firstPetTypeInput = page.getByRole('textbox').first();
        const editButton = page.getByRole('button', { name: 'Edit' }).first();
        const updateButton = page.getByRole('button', { name: 'Update' });

        // Edit first pet type to "rabbit"
        await editButton.click();
        await expect(nameInput).toHaveValue('cat');
        await nameInput.fill('rabbit');
        await updateButton.click();
        
        await expect(page.getByRole('heading', { name: 'Pet Types' })).toBeVisible();
        await expect(firstPetTypeInput).toHaveValue('rabbit');

        // Edit the same pet type back to "cat"
        await editButton.click();
        await expect(nameInput).toHaveValue('rabbit');
        await nameInput.fill('cat');
        await updateButton.click();

        await expect(page.getByRole('heading', { name: 'Pet Types' })).toBeVisible();
        await expect(firstPetTypeInput).toHaveValue('cat');
    });
});
