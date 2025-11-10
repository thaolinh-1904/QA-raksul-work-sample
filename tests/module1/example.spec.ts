import { test, expect } from '@playwright/test';
import { Form, MessageContent } from '../../src/POMs/form';

import fs from 'fs';
import path from 'path';

// Read config from file JSON
const configPath = path.resolve(__dirname, 'example.json');
const suiteConf = JSON.parse(fs.readFileSync(configPath, 'utf8'));

test('TC1: Submit form successfully with all valid information', async ({ page }) => {
  const caseConf = suiteConf.case.TC1;
  const form = new Form(page);
  
  await test.step("Open form then input data",  async () => {
    await page.goto(suiteConf.base_url)
    await form.inputData(caseConf.input_data)
  });
  
  await test.step("Click Submit button then verify",  async () => {
    await page.locator(`//button[@type="submit"]`).click();
    expect(await form.isMessageVisible(MessageContent.SUBMIT_SUCCESS)).toBeTruthy();
  });
  console.log();
  console.log();
});

test('TC2: Submit form successfully with all valid information', async ({ page }) => {
  await test.step("Open form then input data", async () => {
    await page.goto('https://raksul.github.io/recruit-qa-engineer-work-sample/');

    await page.fill('//input[@id="form_item_email"]', 'nganmai@mailsac.com');
    await page.fill('//input[@id="form_item_lastName"]', 'Mai');
    await page.fill('//input[@id="form_item_firstName"]', 'Ngan');
    await page.selectOption('//span[@class="ant-select-selection-item"]', { label: 'Other' });
    await page.check('//input[@type="checkbox" and @value="Printing"]');
    await page.check('//input[@type="radio" and @value="Reseller"]');
    await page.fill('//textarea[@id="form_item_explanation"]', 'NaN');
  });

  await test.step("Click Submit button then verify", async () => {
    await page.click('//button[@type="submit"]');
    const successMessage = page.locator(`text=${MessageContent.SUBMIT_SUCCESS}`);
    await expect(successMessage).toBeVisible();
  });
});
