import { expect, test } from "@playwright/test";

test("owner content is bilingual, discoverable, and fits phones", async ({ page }) => {
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const prefix of ["", "/en"]) {
      for (const route of ["/events/", "/club/"]) {
        const response = await page.goto(prefix + route);
        expect(response?.status()).toBe(200);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
        const alternate = (prefix ? "" : "/en") + route;
        expect(await page.locator(".language-switch").evaluate((link: HTMLAnchorElement) => new URL(link.href).pathname)).toBe(alternate);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
        await page.locator(".language-switch").click();
        expect(new URL(page.url()).pathname).toBe(alternate);
        await page.locator(".language-switch").click();
      }
      await expect(page.locator("[data-member-tier]")).toHaveCount(5);
      await expect(page.locator(".club-rewards li")).toHaveCount(7);
      await expect(page.locator(".partner-list li")).toHaveCount(6);
      await expect(page.locator("#membership-terms")).toContainText("500");
      await page.locator(`.footer-nav a[href="${prefix}/events/"]`).click();
      await expect(page.locator("#collaborations")).toBeVisible();
    }
  }
});

test("school and brand enquiries have separate entry points in both languages", async ({ page }) => {
  for (const { width, prefix } of [
    { width: 390, prefix: "" },
    { width: 1440, prefix: "/en" },
  ]) {
    const events = `${prefix}/events/`;
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${prefix}/`);

    await page.locator(`main a[href="${events}#collaborations"]`).click();
    await expect(page).toHaveURL(`${events}#collaborations`);
    const brand = page.locator("#collaborations");
    await expect(brand.locator('a[href="tel:+66850664451"]')).toBeVisible();
    await expect(brand.getByRole("link", { name: /Facebook/ })).toHaveAttribute(
      "href",
      "https://www.facebook.com/Acupofzoocafe/",
    );
    await expect(brand.getByRole("heading", { name: "Yagi Milk Probiotic" })).toHaveCount(1);
    await expect(brand.getByRole("img", { name: /Yagi Milk Probiotic/ })).toHaveCount(2);
    await expect(brand.getByRole("heading", { name: "Suzuki Demo Day" })).toBeVisible();

    await page.locator('#events-top a[href="#group-visits"]').click();
    await expect(page).toHaveURL(`${events}#group-visits`);
    await expect(page.locator('#group-visits a[href="tel:+66989838037"]')).toBeInViewport();
    await page.locator('#events-top a[href="#collaborations"]').click();
    await expect(page).toHaveURL(`${events}#collaborations`);
    await expect(brand.locator('a[href="tel:+66850664451"]')).toBeInViewport();

    await page.goto(`${prefix}/visit/`);
    await page.locator(`main a[href="${events}#group-visits"]`).click();
    await expect(page).toHaveURL(`${events}#group-visits`);
    await expect(page.locator("#group-title")).toBeInViewport();

    if (width === 390) await page.locator(".menu-button").click();
    const nav = page.locator("#site-nav");
    const routes = ["cafe", "animals", "activities", "news", "events", "club", "farm", "visit"];
    expect(await nav.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href")))).toEqual(
      routes.map(route => `${route === "news" ? "" : prefix}/${route}/`),
    );
    await expect(nav.locator(`a[href="${prefix}/club/"]`)).toHaveCSS("border-top-width", "0px");
    const entry = nav.locator(`a[href="${events}"]`);
    await expect(entry).toHaveAttribute("aria-current", "page");
    await entry.click();
    await expect(page).toHaveURL(events);
  }
});

test("desktop navigation fits at its compact and full-width breakpoints", async ({ page }) => {
  for (const width of [1051, 1100, 1232, 1271, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/events/", "/en/events/"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const nav = page.locator("#site-nav");
      await expect(nav.locator(`a[href="${path}"]`)).toBeVisible();
      const fits = await nav.evaluate((element) => {
        const header = element.closest("header")!;
        const navBox = element.getBoundingClientRect();
        const logo = header.querySelector(".wordmark")!.getBoundingClientRect();
        const tools = header.querySelector(".header-tools")!.getBoundingClientRect();
        const links = Array.from(element.querySelectorAll("a"), link => link.getBoundingClientRect());
        return navBox.left >= logo.right && navBox.right <= tools.left && tools.right <= innerWidth
          && links.length === 8 && links.every(link =>
            link.left >= navBox.left - 1 && link.right <= navBox.right + 1
            && Math.abs(link.top - links[0].top) < 1 && link.height <= 45);
      });
      expect(fits, `${path} at ${width}px`).toBe(true);
    }
  }
});

test("club tiers keep their artwork, coupon separators and added benefits in both languages", async ({ page }) => {
  const tiers = ["Friend", "Buddy", "Besties", "Soulmate", "Family"];
  const highlightedRows = [0, 2, 3, 3, 2];
  const copy = {
    th: [
      { guest: "—", coupons: ["—"], additions: [] },
      { guest: "1 ครั้ง", coupons: ["อาหารสัตว์"], additions: ["1 ครั้ง", "อาหารสัตว์"] },
      { guest: "1 ครั้ง", coupons: ["อาหารสัตว์", "+ ตะกร้าอาหารสัตว์"], additions: ["5%", "ตะกร้าอาหารสัตว์", "+ ของที่ระลึก"] },
      { guest: "เดือนละ 1 ครั้ง", coupons: ["อาหารสัตว์", "+ ตะกร้าอาหารสัตว์", "+ เครื่องดื่ม 1 ฟรี 1"], additions: ["10%", "เดือนละ 1 ครั้ง", "เครื่องดื่ม 1 ฟรี 1"] },
      { guest: "เดือนละ 1 ครั้ง", coupons: ["อาหารสัตว์", "+ ตะกร้าอาหารสัตว์", "+ เครื่องดื่ม 1 ฟรี 1", "+ ของที่ระลึกปีใหม่"], additions: ["15%", "ของที่ระลึกปีใหม่"] },
    ],
    en: [
      { guest: "—", coupons: ["—"], additions: [] },
      { guest: "Once", coupons: ["Animal food"], additions: ["Once", "Animal food"] },
      { guest: "Once", coupons: ["Animal food", "+ food basket"], additions: ["5%", "food basket", "+ souvenir"] },
      { guest: "Once a month", coupons: ["Animal food", "+ food basket", "+ buy-one-get-one drink"], additions: ["10%", "Once a month", "buy-one-get-one drink"] },
      { guest: "Once a month", coupons: ["Animal food", "+ food basket", "+ buy-one-get-one drink", "+ New Year souvenir"], additions: ["15%", "New Year souvenir"] },
    ],
  };
  for (const locale of ["th", "en"] as const) {
    await page.goto(locale === "th" ? "/club/" : "/en/club/");
    await expect(page.locator(".tier-heading h3")).toHaveText(tiers);
    for (const [index, name] of tiers.entries()) {
      const tier = page.locator(`[data-member-tier="${name}"]`);
      const benefits = tier.locator(".tier-benefits > div");
      await expect(tier.locator(".tier-artwork")).toHaveAttribute("src", new RegExp(`${name.toLowerCase()}\\.`));
      await expect(tier.locator(".tier-benefit--new")).toHaveCount(highlightedRows[index]);
      await expect(benefits.nth(1).locator("dd")).toHaveText(copy[locale][index].guest);
      await expect(benefits.nth(2).locator(".tier-coupon")).toHaveText(copy[locale][index].coupons);
      await expect(tier.locator(".tier-benefit__addition")).toHaveText(copy[locale][index].additions);
      await expect(benefits.nth(3).locator(".tier-coupon")).toHaveCount(index >= 2 ? 1 : 0);
    }
  }
});

test("map and every place link remain available without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/activities/#garden");
  const map = page.locator("[data-shop-map]");
  await expect(map.locator(".shop-map-illustration")).toBeVisible();
  await expect(map.locator(".map-static-stops > li > a")).toHaveCount(20);
  await expect(map.locator(".map-detail")).toHaveCount(0);
  await expect(page.locator("#free-zone")).toContainText("1 ออร์เดอร์ต่อท่าน");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  await map.locator('.map-static-stops a[href="/activities/#wishes"]').focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/#wishes$/);
  await expect(page.locator("#wishes")).toContainText("น้องจิ้งจอกเก้าหาง");
  await page.goto("/animals/");
  await expect(page.locator("[data-resident]")).toHaveCount(23);
  await expect(page.locator("#animal-family")).toContainText("มีตังค์");
  await context.close();
});

test("the food and drinks covers open the owner’s Heyzine books in a new tab", async ({ page, context }) => {
  await context.route("https://heyzine.com/flip-book/**", (route) => route.fulfill({ body: "Menu book" }));
  for (const [path, bookId] of [["cafe/food", "72a5470ad6"], ["cafe/drinks", "587e5387cd"]]) {
    const destination = `https://heyzine.com/flip-book/${bookId}.html`;
    await page.goto(`/en/${path}/`);
    await expect(page.locator("iframe")).toHaveCount(0);
    const cover = page.locator(".menu-book");
    await expect(cover).toHaveAttribute("href", destination);
    const image = cover.locator("img");
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const opened = page.waitForEvent("popup");
    await image.click();
    const book = await opened;
    await expect(book).toHaveURL(destination);
    await expect(page).toHaveURL(`/en/${path}/`);
    await book.close();
  }
});

test("home dining and pet sections introduce the visit and club artwork follows the visitor guide", async ({ page }) => {
  for (const {width, route} of [{width: 320, route: "/"}, {width: 1440, route: "/en/"}]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    const photos = page.locator(".home-cafe-photos img");
    await expect(photos).toHaveCount(4);
    const [lunch, pastry, drinks, seats] = await photos.evaluateAll(images =>
      images.map(image => image.getBoundingClientRect().width));
    expect(lunch).toBeGreaterThan(pastry * 1.25);
    expect(seats).toBeGreaterThan(drinks * 1.25);
    await expect(page.locator("#cafe-at-a-glance .cafe-link")).toHaveAttribute("href", route + "cafe/");
    const petSection = page.locator("#cafe-at-a-glance + #pet-friendly");
    await page.locator('.hero-lede a[href="#pet-friendly"]').click();
    await expect(petSection.getByRole("heading", { level: 2 })).toBeInViewport();
    await expect(petSection).toContainText(route === "/" ? /น้องหมา น้องแมว หรือสัตว์เลี้ยงตัวอื่น/ : /dog, cat or another pet/);
    await expect(page.locator(".home-cafe-photos")).toContainText(route === "/" ? "ครัวซองต์" : "croissant");
    await expect(petSection.locator(".home-pets-album img")).toHaveCount(2);
    await expect(petSection.getByRole("heading", { level: 3 })).toHaveCount(0);
    const dogRoomPhoto = petSection.locator("figure").filter({ hasText: route === "/" ? "ทักทายกันในห้องน้องหมา" : "Saying hello in the dog room" });
    await expect(dogRoomPhoto.getByRole("img")).toHaveAttribute("src", /dog-room-hello/);
    for (const photo of [...await photos.all(), ...await petSection.getByRole("img").all()]) {
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      await expect(photo).toHaveAttribute("alt", /\S/);
      const ratioDifference = await photo.evaluate((img: HTMLImageElement) =>
        Math.abs(img.clientWidth / img.clientHeight - img.naturalWidth / img.naturalHeight));
      expect(ratioDifference).toBeLessThan(0.02);
    }
    await petSection.getByRole("link").click();
    await expect(page.locator("#visit-guide")).toBeInViewport();
    await expect(page.locator("#visit-guide + .club-invitation")).toHaveCount(1);
    const invitation = page.locator(".club-invitation");
    for (const className of ["club-invitation__mascot", "club-invitation__card"]) {
      const image = invitation.locator(`img.${className}`);
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
    }
    await expect(invitation.locator("a")).toHaveAttribute("href", route + "club/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});
