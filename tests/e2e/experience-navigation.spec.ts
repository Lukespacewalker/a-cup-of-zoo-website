import { expect, test } from "@playwright/test";

test("the homepage guides visitors from the animals to activities, passes and arrival in either language", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const prefix of ["", "/en"]) {
      const home = prefix + "/";
      await page.goto(home);
      const nav = page.locator("[data-hero-actions]");
      const anchors = ["#animal-family", "#garden", "#passes", "#visit-guide"];
      expect(await nav.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href")))).toEqual(anchors);
      expect(await page.locator(anchors.join(",")).evaluateAll(sections => sections.map(section => "#" + section.id))).toEqual(anchors);
      await expect(page.locator(".hero-lede strong")).toContainText(prefix ? /dog, cat or other pet/ : /หมา แมว หรือสัตว์เลี้ยงอื่น/);
      await nav.scrollIntoViewIfNeeded();
      await expect(page.locator(".sticky-cta")).toBeHidden();
      for (const anchor of anchors) {
        await nav.locator(`a[href="${anchor}"]`).click();
        await expect(page).toHaveURL(home + anchor);
        await expect(page.locator(anchor)).toBeInViewport();
      }
      await expect(page.locator("#passes")).toContainText(/249/);
      await expect(page.locator("#passes")).toContainText(/349/);
      await expect(page.locator("#passes")).toContainText(prefix ? /food or drink order/ : /ออร์เดอร์ต่อท่าน/);
      await expect(page.locator("#visit-hours")).toContainText("10:00–19:00");
      const guide = page.locator("#visit-guide");
      await expect(guide).toContainText(prefix ? "Khlong 6, Pathum Thani" : "คลอง 6 ปทุมธานี");
      await expect(guide).toContainText(prefix ? "If you’re driving" : "ถ้าเดินทางด้วยรถยนต์");
      const map = guide.getByRole("link", { name: prefix ? "Open Google Maps" : "เปิด Google Maps", exact: true });
      await expect(map).toHaveAttribute("href", (await page.locator("footer .footer-directions").getAttribute("href"))!);
      await expect(guide.locator('a[href^="tel:"]').first()).toBeVisible();
      const transit = page.locator("#from-bangkok");
      await expect(transit.getByRole("heading", { name: prefix ? "By public transport" : "เดินทางด้วยขนส่งสาธารณะ", exact: true })).toBeVisible();
      await transit.locator("summary").click();
      await expect(transit).toContainText(prefix ? /taxi from Rangsit/i : /แท็กซี่จากสถานีรังสิต/);
      if (width === 390) {
        await expect(page.locator(".sticky-cta")).toBeVisible();
        await page.locator(".sticky-cta .visit-link").click();
        await expect(page).toHaveURL(home + "#visit-guide");
      }
    }
  }
});

test("the home arrival guide links to the complete holiday calendar in the selected language", async ({ page }) => {
  for (const prefix of ["", "/en"]) {
    await page.goto(prefix + "/#visit-guide");
    await page.locator('#visit-hours a[href$="/visit/#visit-hours"]').click();
    const schedule = page.locator("#visit-hours");
    await expect(schedule.getByRole("heading", { name: prefix ? "Public holiday hours" : "เวลาเปิด–ปิดวันหยุดนักขัตฤกษ์" })).toBeVisible();
    await expect(schedule.locator('.hours + .hours-exceptions time[datetime="2027-01-01"]').locator("..")).toContainText(prefix ? "New Year’s Day" : "วันขึ้นปีใหม่");
    await expect(schedule.getByRole("link", { name: /Facebook/i })).toHaveCount(0);
  }
});
