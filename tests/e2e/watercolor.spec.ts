import { expect, test } from "@playwright/test";

test("the wishing corner and ema details keep their section when switching languages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/activities/#wishes");
  await expect(page.locator("#wishes")).toContainText("Nine-Tailed Fox");
  await page.getByRole("link", { name: "TH (Thai)", exact: true }).click();
  await expect(page).toHaveURL("/activities/#wishes");
  await expect(page.locator("#wishes")).toContainText("น้องจิ้งจอกเก้าหาง");
  await expect(page.locator("#ema")).toBeInViewport();
  await expect(page.locator("#ema")).toContainText("รับป้ายเอมะฟรี 1 แผ่น");
  await expect(page.locator("#wishing-corner")).toHaveCount(0);
  await page.goto("/");
  await page.locator('[data-hero-actions] a[href="#passes"]').click();
  await expect(page.locator("#passes-title")).toBeInViewport();
  await expect(page.locator("#admission-terms")).toContainText("ต่ำกว่า 100 ซม. เข้าฟรีทุกโซน");
});
