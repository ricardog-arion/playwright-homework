import test from '@playwright/test';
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
        await test.expect(page.getByRole('heading', { name: 'Pet Types' })).toBeVisible();
    });

    test('should allow to click edit on the first pet type', async ({ page }) => {
        await page.getByRole('button', { name: 'Edit' }).first().click();
        await test.expect(page.getByRole('heading', { name: 'Edit Pet Type' })).toBeVisible();
    });

    test('should allow to edit the name of the first pet type', async ({ page }) => {
        const editButton = page.getByRole('button', { name: 'Edit' }).first();
        await test.expect(editButton).toBeVisible();
        await editButton.click();
        
        const nameInput = page.locator('#name');
        
        // Wait for the input field to be populated with the current name from the API
        await test.expect(nameInput).toHaveValue(/.+/);
        
        await nameInput.fill("rabbit");
        await page.getByRole('button', { name: 'Update' }).click();
        
        await test.expect(page).toHaveURL(/\/pettypes\/?$/);

        const firstPetType = page.locator('#pettypes tbody tr').first().locator('input');
        await test.expect(firstPetType).toBeVisible();
        await test.expect(firstPetType).toHaveValue("rabbit");
    });

    test('should edit the pet type name back to cat', async ({ page }) => {
        const editButton = page.getByRole('button', { name: 'Edit' }).first();
        await test.expect(editButton).toBeVisible();
        await editButton.click();

        const nameInput = page.locator('#name');
        
        // Wait for the input to load its value (which should be "rabbit" from the previous test)
        await test.expect(nameInput).toHaveValue("rabbit");

        await nameInput.fill("cat");
        await page.getByRole('button', { name: 'Update' }).click();

        await test.expect(page).toHaveURL(/\/pettypes\/?$/);

        const firstPetType = page.locator('#pettypes tbody tr').first().locator('input');
        await test.expect(firstPetType).toBeVisible();
        await test.expect(firstPetType).toHaveValue("cat");
    });
});