import { expect, test } from "@playwright/test";

test("visit CTA keeps the supplied Maps destination", async ({ page }) => {
  await page.goto("/visit/");
  const location = page.locator("#visit-location");
  await expect(location).toContainText("ถ้าเดินทางด้วยรถยนต์ ใช้หมุดร้านด้านล่างเพื่อนำทางได้เลย");
  await expect(location.getByRole("link", { name: "เปิด Google Maps", exact: true })).toHaveAttribute("href", /^https:\/\/www\.google\.com\/maps\/place\/.*!1s0x311d832435d52fff:0xbc56f5d0ec0344ad/);
  await expect(page.locator('a[href="tel:+66989838037"]').first()).toBeVisible();
  await expect(page.locator('a[href="tel:+66922791890"]').first()).toBeVisible();
  await expect(page.locator('footer a[href="tel:+66989838037"]')).toBeVisible();
  await expect(page.locator('footer a[href="tel:+66922791890"]')).toBeVisible();
});

test("mobile Visit shows hours first, then visit options and the map", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/visit/");

  const main = page.locator("main");
  const sections = main.locator("section[id^='visit-']");
  expect(await sections.evaluateAll(elements => elements.map(element => element.id))).toEqual([
    "visit-hours",
    "visit-options",
    "visit-location",
  ]);
  await expect(main.locator("#visit-hours .hours")).toBeInViewport({ ratio: 1 });

  const options = main.locator("#visit-options");
  const packages = options.getByRole("link", { name: "ดูแพ็กเกจ", exact: true });
  const groups = options.getByRole("link", { name: "ดูข้อมูลสำหรับกลุ่ม", exact: true });
  await expect(options.getByRole("link")).toHaveCount(2);
  await expect(packages).toBeVisible();
  await expect(packages).toHaveAttribute("href", "/activities/#passes");
  await expect(groups).toBeVisible();
  await expect(groups).toHaveAttribute("href", "/events/#group-visits");
  await expect(main.locator("#visit-location iframe")).toHaveAttribute("src", /[?&]cid=13571304804789208237&/);
  await expect(main.getByRole("heading", { name: "เลือกมาเที่ยวแบบที่ชอบ" })).toHaveCount(0);
  await expect(main).not.toContainText(/ขั้นต่ำ\s*1\s*ออร์เดอร์ต่อคน|One Zone Pass|All Zone Pass|(?:249|349)\s*บาท/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

  const image = options.locator(".visit-card-photo").first();
  await image.scrollIntoViewIfNeeded();
  const bounds = (await image.boundingBox())!;
  await page.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  await expect(page).toHaveURL("/activities/#passes");
});

test("visit shortcuts lead to localized public transport directions", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const locale of ["th", "en"]) {
    const english = locale === "en";
    const path = english ? "/en/visit/" : "/visit/";
    await page.goto(path);
    await expect(page.locator(".visit-heading")).toContainText(
      english ? "Your own dog, cat or other pet is welcome." : "พาหมา แมว หรือสัตว์เลี้ยงอื่น ๆ ของคุณมาเที่ยวด้วยได้",
    );

    const transitLabel = english ? "By public transport" : "เดินทางด้วยขนส่งสาธารณะ";
    const shortcuts = page.getByRole("navigation", { name: english ? "On this page" : "ในหน้านี้" });
    await shortcuts.getByRole("link", { name: english ? transitLabel : "ขนส่งสาธารณะ", exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`${path}#from-bangkok`);
    const transit = page.locator("#from-bangkok");
    await expect(transit.getByRole("heading", { level: 3, name: transitLabel, exact: true })).toBeInViewport();
    await expect(transit).toContainText(english ? "Take a taxi or book a ride" : "เรียกแท็กซี่หรือรถผ่านแอป");
    await expect(transit.getByRole("listitem")).toHaveCount(2);
    await expect(transit.getByRole("link", { name: english ? "Red Line timetable" : "ตารางเดินรถสายสีแดง" })).toHaveAttribute(
      "href", `https://www.srtet.co.th/${locale}/fare-timetable`,
    );
    await expect(transit.getByRole("link", { name: english ? "Map from Rangsit station to the café" : "ดูเส้นทางจากสถานีรังสิตถึงร้าน" })).toHaveAttribute(
      "href", /origin=Rangsit\+Railway\+Station.*destination=A\+cup\+of\+zoo/,
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});

test("mobile visitors can open Maps and see prices and payment before package photos", async ({ page }) => {
  for (const prefix of ["", "/en"]) {
    await page.setViewportSize({ width: 390, height: 664 });
    await page.goto(`${prefix}/visit/`);
    await expect(page.locator("#visit-hours .hours")).toBeInViewport({ ratio: 1 });
    await expect(page.locator("#visit-hours summary")).toBeInViewport({ ratio: 1 });
    const paymentLabel = prefix ? "Payment methods" : "การชำระเงิน";
    await expect(page.locator("main")).not.toContainText(prefix ? "PromptPay" : "พร้อมเพย์");
    const map = page.locator("#visit-location").getByRole("link", { name: prefix ? "Open Google Maps" : "เปิด Google Maps", exact: true });
    const directions = await map.getAttribute("href");
    const shortcut = page.locator(".sticky-cta").getByRole("link", { name: /Google Maps/ });
    await expect(shortcut).toBeInViewport();
    await expect(shortcut).toHaveAttribute("href", directions!);

    await page.locator("#visit-options").getByRole("link").first().click();
    const freeEntry = page.locator(".child-admission");
    await expect(freeEntry.getByRole("heading")).toHaveText(prefix ? "Children under 100 cm tall enter all zones free." : "เด็กสูงต่ำกว่า 100 ซม. เข้าฟรีทุกโซน");
    await expect(freeEntry).toBeInViewport({ ratio: 1 });
    await expect(freeEntry).toContainText(prefix ? /Indoor.*49 THB/ : /Indoor.*49 บาท/);
    const summary = page.locator(".pass-summary");
    for (const card of ["#one-zone", "#all-zone"]) {
      const price = await page.locator(`${card} .activity-pass__price`).innerText();
      await expect(summary.getByText(price, { exact: true })).toBeInViewport({ ratio: 1 });
    }
    await expect(summary).toContainText(await page.locator("#free-zone .activity-pass__includes").innerText());
    const payment = summary.locator("#payment-methods");
    await expect(payment).toBeInViewport();
    await expect(page.locator("main")).not.toContainText(paymentLabel);
    await expect(payment).toContainText(prefix ? "cash (Thai baht) and PromptPay" : "เงินสด (บาทไทย) และพร้อมเพย์");
    await expect(payment).toContainText(
      prefix
        ? /don’t accept credit cards.*Visa, Mastercard or American Express.*Alipay or WeChat Pay/
        : /ยังไม่รับบัตรเครดิต.*Visa, Mastercard และ American Express.*Alipay และ WeChat Pay/,
    );
    await expect(page.locator(".sticky-cta .visit-link")).toHaveAttribute("href", `${prefix}/visit/`);
    await page.locator("#outdoor-pass .activity-pass__hours a").click();
    await expect(page).toHaveURL(`${prefix}/visit/#visit-hours`);
    await expect(page.locator("#visit-hours-title")).toBeInViewport();
  }
});

test("mobile layout has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test("mobile menu opens and Escape closes it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "เมนู" }).click();
  await expect(page.getByRole("navigation", { name: "หลัก" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "หลัก" })).toBeHidden();
});

test("theme control responds to keyboard activation and persists after navigation", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("cup-theme", "light"));
  await page.reload();
  const theme = page.getByRole("button", { name: "โหมดสว่าง", exact: true });
  await theme.focus();
  const lightBackground = await page.locator("body").evaluate((body) => getComputedStyle(body).backgroundColor);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "โหมดมืด", exact: true })).toBeVisible();
  expect(await page.locator("body").evaluate((body) => getComputedStyle(body).backgroundColor)).not.toBe(lightBackground);
  await page.goto("/animals/");
  await expect(page.getByRole("button", { name: "โหมดมืด", exact: true })).toBeVisible();
});

test("homepage section shortcuts support visible keyboard focus and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const prefix of ["", "/en"]) {
    await page.goto(prefix + "/");
    for (const target of ["#animal-family", "#garden"]) {
      const link = page.locator(`[data-hero-actions] a[href="${target}"]`);
      await link.focus();
      await expect(link).toBeFocused();
      expect(await link.evaluate((element) => element.matches(":focus-visible") && getComputedStyle(element).outlineStyle !== "none")).toBe(true);
      expect(await link.evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0s");
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(prefix + "/" + target);
      await expect(page.locator(target)).toBeInViewport();
    }
  }
});
