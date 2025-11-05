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
  const caseConf = suiteConf.case.TC1;
  const form = new Form(page);
  
  await test.step("Open form then input data",  async () => {
    await page.goto(suiteConf.base_url)
    //await form.inputData(caseConf.input_data)
    const data = caseConf.input_data;

    await form.inputTextField("email", data.email);
    await form.inputTextField("lastName", data.lastName);
    await form.inputTextField("firstName", data.firstName);
    await form.selectInfoSource(data.infoSource);
    await form.selectServicesOfInterest(data.servicesOfInterest);
    await form.selectTypeOfAssociation(data.typeOfAssociation);
    await form.inputTextField("explanation", data.explanation);
  });

  await test.step("Click Submit button then verify",  async () => {
    await page.locator(`//button[@type="submit"]`).click();
    expect(await form.isMessageVisible(MessageContent.SUBMIT_SUCCESS)).toBeTruthy();
  });
  console.log();
  console.log();
});