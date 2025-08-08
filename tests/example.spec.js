import { test, expect } from '@playwright/test';

const accounts = [
  { username: "admin_example", password: "123456" },
  { username: "@dmin_example", password: "123456" },
  { username: "admin_example", password: "!23456" },
];

const projects = [
  { tittle: "", client: "", eshours: "", priority: "", startdate: "", enddate: "", summary: "", des: ""},
];

const addProject = async (page, title, client, eshours, priority, startdate, enddate, summary, des) => {
  await page.locator('input[name="title"]').scrollIntoViewIfNeeded();
  await page.locator('input[name="title"]').fill(title);

  await page.locator('input[name="title"]').scrollIntoViewIfNeeded();
  await page.click('#select2-client_id-container');
  const countClient = await page.locator('[id*="select2-client_id-result-"]').count();
  console.log('client item to choose: ', countClient);
  
}

const login = async (page, username, password) => {
  await page.locator("#iusername").fill(username);
  await page.locator("#ipassword").fill(password);
  await page.click('button:has-text("Login")');
};

test.describe('Login Feature', () => {
  test('TS01_Invalid Username', async ({ page }) => {
    await page.goto('https://hrm.anhtester.com/');
    await login(page, accounts[1].username, accounts[1].password);
    await expect(page.locator('text=Invalid Login Credentials.')).toBeVisible();
    console.log("TS01 Success !");
  });

  test('TS02_Invalid Password', async ({ page }) => {
    await page.goto('https://hrm.anhtester.com/');
    await login(page, accounts[2].username, accounts[2].password);
    await expect(page.locator('text=Invalid Login Credentials.')).toBeVisible();
    console.log("TS02 Success !");
  });

  test('TS03_Login Success', async ({ page }) => {
    await page.goto('https://hrm.anhtester.com/');
    await login(page, accounts[0].username, accounts[0].password);
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*desk.*/);
    console.log("TS03 Success !");
  });
});

test.describe('Manage Projects Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://hrm.anhtester.com/');
    await login(page, accounts[0].username, accounts[0].password);
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*desk.*/);
    await page.click('span:has-text("Projects")');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*projects-list.*/);
  });  

  test('TC04_AddProject', async ({ page }) => {
    const addNewBtn = page.locator('a:has-text("Add New")[href="#add_form"]');
    await expect(addNewBtn).toBeVisible();
    await addNewBtn.click();
    await page.waitForLoadState('networkidle');
    
    await page.locator('input[name="title"]').scrollIntoViewIfNeeded();
    await page.locator('input[name="title"]').fill("theTest");

    await page.locator('select[name="client_id"]').scrollIntoViewIfNeeded();
    await page.selectOption('select[name="client_id"]', '225');

    await page.locator('input[name="budget_hours"]').scrollIntoViewIfNeeded();
    await page.locator('input[name="budget_hours"]').fill("3:00");

    await page.locator('select[name="priority"]').scrollIntoViewIfNeeded();
    await page.selectOption('select[name="priority"]', '1');

    await page.locator('input[name="start_date"]').scrollIntoViewIfNeeded();
    await page.locator('input[name="start_date"]').fill("08-08-2025");
    await page.locator('button.dtp-btn-ok.btn.btn-flat.btn-primary.btn-sm:has-text("OK")').nth(1).scrollIntoViewIfNeeded();
    await page.locator('button.dtp-btn-ok.btn.btn-flat.btn-primary.btn-sm:has-text("OK")').nth(1).click();

    await page.locator('input[name="end_date"]').scrollIntoViewIfNeeded();
    await page.locator('input[name="end_date"]').fill("08-08-2026");
    await page.locator('button.dtp-btn-ok.btn.btn-flat.btn-primary.btn-sm:has-text("OK")').nth(2).scrollIntoViewIfNeeded();
    await page.locator('button.dtp-btn-ok.btn.btn-flat.btn-primary.btn-sm:has-text("OK")').nth(2).click();

    await page.locator('textarea[name="summary"]').scrollIntoViewIfNeeded();
    await page.locator('textarea[name="summary"]').fill("manucian"); 

    await page.locator('select[name="assigned_to[]"]').scrollIntoViewIfNeeded();
    await page.selectOption('select[name="assigned_to[]"]', '77');

    const frame = page.frameLocator('iframe');
    await frame.locator('body').fill('Nội dung test tự động');

    await page.locator('button.btn.btn-primary.ladda-button:has-text("Save")').nth(1).scrollIntoViewIfNeeded();
    await page.locator('button.btn.btn-primary.ladda-button:has-text("Save")').nth(1).click();
  });
});