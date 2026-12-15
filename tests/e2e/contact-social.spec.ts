import { expect, test } from "@playwright/test";

test("the homepage shows one compact social section in its footer in either language", async ({ page }) => {
  const profiles = [
    "https://www.facebook.com/Acupofzoocafe/",
    "https://www.instagram.com/acupofzoo/",
    "https://www.tiktok.com/@acupofzoo",
    "https://www.youtube.com/@acupofzoofamily1786",
  ];
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/en/"]) {
      await page.goto(path);
      const footer = page.locator("footer");
      const heading = path === "/" ? "เป็นเพื่อนกันต่อ" : "Stay in touch";
      await expect(page.getByRole("heading", { name: heading, exact: true })).toHaveCount(1);
      const social = footer.getByRole("region", { name: heading });
      await expect(social.locator(".footer-social-tags")).toContainText(
        path === "/" ? "#คาเฟ่สัตว์คลองหก" : "#Khlong6AnimalCafe",
      );
      await footer.scrollIntoViewIfNeeded();
      const illustration = social.locator("img");
      await illustration.scrollIntoViewIfNeeded();
      await expect(illustration).toHaveAttribute("alt", "");
      await expect(illustration).toHaveCSS("width", "48px");
      await expect.poll(() => illustration.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
      await expect(footer.locator("address")).toContainText("27/8");
      await expect(footer.locator("address")).toContainText("12120");
      const directions = footer.getByRole("link", { name: path === "/" ? "เปิดแผนที่มาร้าน" : "Get directions", exact: true });
      await expect(directions).toHaveText(path === "/" ? "เปิดแผนที่มาร้าน" : "Get directions");
      await expect(directions.locator("svg[aria-hidden=true]")).toBeVisible();
      for (const number of ["+66659956963", "+66894246908", "+66850664451"]) await expect(footer.locator(`a[href="tel:${number}"]`)).toBeVisible();
      for (const href of profiles) {
        const link = social.locator(`a[href="${href}"]`);
        await expect(link).toBeVisible();
        expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
        await link.focus();
        await expect(link).toBeFocused();
        await expect(page.locator(`a[href="${href}"]`)).toHaveCount(1);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    }
  }
});
