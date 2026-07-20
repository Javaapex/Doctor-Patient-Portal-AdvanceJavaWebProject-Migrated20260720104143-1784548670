import { test, expect } from '@playwright/test';

const baseUrl = process.env.BASE_URL || 'http://localhost:58031';

test('UI route /admin loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/admin`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /admin/doctor loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/admin/doctor`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /admin/edit_doctor loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/admin/edit_doctor`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /admin/index loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/admin/index`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /admin/patient loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/admin/patient`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /admin/view_doctor loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/admin/view_doctor`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /admin_login loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/admin_login`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /change_password loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/change_password`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /doctor loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/doctor`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /doctor/comment loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/doctor/comment`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /doctor/edit_profile loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/doctor/edit_profile`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /doctor/index loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/doctor/index`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /doctor/patient loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/doctor/patient`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /doctor_login loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/doctor_login`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /index loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/index`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /signup loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/signup`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /user_appointment loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/user_appointment`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /user_login loads', async ({ page }, testInfo) => {
  const response = await page.goto(`${baseUrl}/user_login`, { waitUntil: 'networkidle', timeout: 15000 });
  if (response && response.status() >= 400 && response.status() !== 401 && response.status() !== 403) {
    console.error(`FAILED: ${testInfo.title} - Status: ${response.status()} - URL: ${page.url()}`);
  }
  expect(response).not.toBeNull();
  expect([200, 201, 204, 301, 302, 401, 403]).toContain(response!.status());
  const content = await page.content();
  expect(content).not.toContain('Service Unavailable');
  expect(content).not.toContain('Error 503');
  // Verify it's the migrated application shell
  await expect(page.locator('body')).toBeVisible();
});
