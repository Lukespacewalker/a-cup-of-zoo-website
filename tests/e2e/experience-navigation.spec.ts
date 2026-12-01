import { expect, test } from "@playwright/test";

test("first-time visitors see pet admission, prices, hours and directions on arrival", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height] of [[320, 667], [390, 844], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    for (const prefix of ["", "/en"]) {
      await page.goto(prefix + "/");
      await page.evaluate(() => document.fonts.ready);
      const summary = page.locator(".visit-summary");
      const welcome = page.locator(".hero-lede strong");
      await expect(welcome).toContainText(prefix ? /dog, cat or other pet/ : /หมา แมว หรือสัตว์เลี้ยงอื่น/);
      const map = summary.getByRole("link", { name: prefix ? "Open map" : "เปิดแผนที่" });
      await expect(map).toHaveAttribute("href", (await page.locator(".letter-actions .button").getAttribute("href"))!);
      const essentials = [
        welcome, map, summary.getByText(prefix ? "Khlong 6, Pathum Thani" : "คลอง 6 ปทุมธานี"),
        summary.getByText(prefix ? "Free entry" : "ไม่มีค่าเข้า"),
        summary.getByText(/249/), summary.getByText(/349/), summary.getByText("10:00–19:00").first(),
      ];
      for (const fact of essentials) await expect(fact).toBeInViewport({ ratio: 1 });
      await summary.locator('a[href="#passes"]').click();
      await expect(page.locator("#passes-title")).toBeInViewport();
      await summary.getByRole("link", { name: prefix ? "Holiday hours" : "เช็กวันหยุด" }).click();
      await expect(page).toHaveURL(prefix + "/visit/#visit-hours");
      const schedule = page.locator("#visit-hours");
      await expect(schedule.getByRole("heading", { name: prefix ? "Public holiday hours" : "เวลาเปิด–ปิดวันหยุดนักขัตฤกษ์" })).toBeVisible();
      await expect(schedule.locator('.hours + .hours-exceptions time[datetime="2027-01-01"]').locator("..")).toContainText(prefix ? "New Year’s Day" : "วันขึ้นปีใหม่");
      await expect(schedule.getByRole("link", { name: /Facebook/i })).toHaveCount(0);
      await page.goto(prefix + "/");
      await summary.locator('a[href$="#from-bangkok"]').click();
      await expect(page.locator("#from-bangkok h3")).toBeInViewport();
    }
  }
});

test("home experiences preserve locale and mobile shortcuts do not duplicate the hero", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const prefix of ["", "/en"]) {
    await page.goto(`${prefix}/`);
    const actions = page.locator("[data-hero-actions]");
    await actions.scrollIntoViewIfNeeded();
    await expect(page.locator(".sticky-cta")).toBeHidden();
    await actions.locator('a[href="#experiences"]').click();
    await expect(page.locator("#experiences")).toBeInViewport();
    await expect(page.locator(".sticky-cta")).toBeVisible();
    const experiences = page.locator(".experience-paths");
    await expect(experiences.locator(`a[href="${prefix}/cafe/"]`)).toHaveCount(1);
    await expect(experiences.locator(`a[href="${prefix}/animals/"]`)).toHaveCount(1);
    await expect(experiences.locator(`a[href="${prefix}/activities/"]`)).toHaveCount(1);
    await page.locator("[data-cat-room-link]").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/animals/#cat-room$`));
    await page.locator("#cat-room").getByRole("link").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/activities/#animal-zones$`));
    await page.goto(`${prefix}/`);
    await actions.scrollIntoViewIfNeeded();
    await expect(page.locator(".sticky-cta")).toBeHidden();
  }
});
