import { expect, test } from "@playwright/test";

test("the activities map aligns with the page gutters from phone to ultrawide", async ({ page }) => {
  for (const width of [320, 768, 860, 861, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/activities/#garden");
    const gutters = await page.locator("main > .shell").evaluate((shell) => {
      const expected = shell.getBoundingClientRect();
      return [
        ".shop-map-heading h2",
        ".shop-map-toolbar",
        ".shop-map-explorer",
      ].map((selector) => {
        const actual = shell.querySelector(selector)!.getBoundingClientRect();
        return Math.max(
          Math.abs(actual.left - expected.left),
          Math.abs(actual.right - expected.right),
        );
      });
    });
    expect(Math.max(...gutters), `${width}px`).toBeLessThan(1);
  }
});

test("every numbered map stop and each facility can be explored, including places without photos", async ({ page }) => {
  const numberedStops = [
    ["cafe", "คาเฟ่และร้านอาหาร", "Café & Restaurant"],
    ["indoor", "Indoor Pet Zone", "Indoor Pet Zone"],
    ["kurama", "สวนคุรามะ", "Kurama Garden"],
    ["oracle", "เซียมซีจิ้งจอกเก้าหาง", "Nine-Tailed Fox Fortune Sticks"],
    ["alligator-gar", "บ่อปลาอัลลิเกเตอร์", "Alligator Gar Pond"],
    ["little-farm", "ลานเพื่อนตัวจิ๋ว", "Little Farm Friend"],
    ["garden", "สวนญี่ปุ่น", "Japanese Garden Zone"],
    ["lotus", "บัวสี่ทิศ", "Four-Directional Lotus Zone"],
    ["koi", "บ่อปลาคาร์ฟ", "Koi Pool"],
    ["fox", "บ้านจิ้งจอก", "Fox House Zone"],
    ["rabbit", "บ้านกระต่าย", "Rabbit House"],
    ["sweet-garden", "สวนตามใจฉัน", "Sweet Garden"],
    ["goat", "บ้านแพะแคระมินิปิ๊กมี่", "Mini Pygmy Goat House"],
    ["bridge", "สะพานแดงญี่ปุ่น", "Japanese Red Bridge"],
    ["boats", "จุดพายเรือชมวิว", "Boat Pier"],
    ["desert", "สวนทะเลทราย", "Desert Zone"],
    ["turtle", "บ้านพี่เต่า", "Turtle Zone"],
  ];
  const paidStops = new Map([
    ["oracle", "wishes"],
    ["alligator-gar", "alligator-gar"],
    ["koi", "koi"],
    ["goat", "goat-milk"],
  ]);
  for (const prefix of ["", "/en"]) {
    for (const route of ["/", "/activities/"]) {
      await page.goto(`${prefix}${route}#garden`);
      const map = page.locator("[data-shop-map]");
      await expect(map.locator("#shop-map-title")).toHaveText(
        route === "/"
          ? prefix ? "Activities & café map" : "กิจกรรมและแผนผังร้าน"
          : prefix ? "One visit, plenty to explore" : "มาครั้งเดียว เที่ยวได้หลายมุม",
      );
      await expect(map.locator("[data-map-overview] h3")).toHaveText(
        prefix ? "Pick your favourite spot" : "เลือกมุมโปรดของคุณ",
      );
      await expect(map.locator("[data-map-pin]")).toHaveCount(20);
      await expect(map.locator(".map-detail")).toHaveCount(0);
      await expect(map.locator("[data-map-zoom]")).toBeVisible();
      for (const [index, [id, th, en]] of numberedStops.entries()) {
        const pin = map.locator(`[data-map-pin="${id}"]`);
        await expect(pin).toHaveAttribute("data-map-number", String(index + 1));
        await expect(pin).toHaveAccessibleName(`${index + 1}. ${prefix ? en : th}`);
        await map.locator("[data-map-select]").selectOption(id);
        const panel = map.locator(`[data-map-panel="${id}"]`);
        await expect(panel).toBeVisible();
        await expect(panel.locator("h3")).toHaveText(prefix ? en : th);
        const paidActivity = paidStops.get(id);
        const destination = id === "cafe"
          ? `${prefix}/cafe/food/`
          : paidActivity
            ? `${prefix}/activities/#${paidActivity}`
            : route === "/"
              ? /^#[\w-]+$/
              : new RegExp(`^${prefix}/(?:(?:activities|animals|visit)/|#garden-story$)`);
        await expect(panel.locator(".cafe-link")).toHaveAttribute("href", destination);
        const href = await panel.locator(".cafe-link").getAttribute("href");
        if (href?.startsWith("#")) {
          await expect(page.locator(href)).toHaveCount(1);
        }
      }
      await expect(map.locator('[data-map-panel="cafe"] .map-stop-note')).toHaveText(
        prefix ? "No admission fee · Minimum 1 order per person" : "ไม่มีค่าเข้า · ขั้นต่ำ 1 ออร์เดอร์ต่อท่าน",
      );
      await expect(map.locator('[data-map-panel="indoor"] .map-stop-note')).toContainText(
        prefix ? "Indoor One Zone Pass or All Zone Pass" : "One Zone Pass (Indoor) หรือ All Zone Pass",
      );
      await expect(map.locator('[data-map-panel="kurama"] .map-stop-note')).toHaveText(
        prefix ? "Free to explore" : "เดินชมฟรี",
      );
      await expect(map.locator('[data-map-panel="boats"] .cafe-link')).toHaveAttribute("href", route === "/" ? "#free-zone" : `${prefix}/activities/#free-zone`);
      for (const id of ["restroom", "parking", "parking-rear"]) {
        await map.locator("[data-map-select]").selectOption(id);
        await expect(map.locator(`[data-map-panel="${id}"]`)).toBeVisible();
      }
      await map.locator("[data-map-select]").selectOption("desert");
      await expect(map.locator('[data-map-panel="desert"] img')).toHaveCount(0);
    }
  }
});

test("both parking pins lead directly to the localized address and directions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("https://www.google.com/maps?**", route => route.abort());
  for (const prefix of ["", "/en"]) {
    for (const route of ["/", "/activities/"]) {
      const home = route === "/";
      for (const [id, width] of [["parking", 390], ["parking-rear", 1440]] as const) {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(prefix + route + "#garden");
        await page.locator("[data-map-select]").selectOption(id);
        const link = page.locator(`[data-map-panel="${id}"] .cafe-link`);
        const target = home ? "#visit-location" : prefix + "/visit/#visit-location";
        await expect(link).toHaveAttribute("href", target);
        await link.click();
        await expect(page).toHaveURL((home ? prefix + "/" : "") + target);
        await expect(page.locator('#visit-location a[href*="google.com/maps/place"]')).toBeInViewport({ ratio: 1 });
      }
    }
  }
});

test("animal links on the shop map open the matching animal profile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  for (const [route, animal] of [["/activities/", "fox"], ["/en/", "turtle"]]) {
    await page.goto(route + "#garden");
    await page.locator("[data-map-select]").selectOption(animal);
    await page.locator(`[data-map-panel="${animal}"] .cafe-link`).click();
    const prefix = route.startsWith("/en/") ? "/en" : "";
    await expect(page).toHaveURL(route.includes("activities") ? `${prefix}/animals/#party-${animal}` : `${prefix}/#party-${animal}`);
    await expect(page.locator(`#party-${animal} [data-party-heading]`)).toBeInViewport();
  }
});

test("home packages follow the map, and activities packages precede the map", async ({ page }) => {
  for (const prefix of ["", "/en"]) {
    await page.goto(`${prefix}/`);
    await expect(page.locator("#garden [data-map-heading] + .shop-map-toolbar + .shop-map-explorer")).toHaveCount(1);
    await expect(page.locator("#garden ~ #passes .activity-pass")).toHaveCount(4);
    await expect(page.locator("#experiences")).toHaveCount(0);
    await expect(page.locator("[data-shop-map]")).toHaveCount(1);
    await page.locator("[data-map-activities]").click();
    await expect(page).toHaveURL(`${prefix}/activities/#experiences`);
    await expect(page.locator("#experiences-title")).toBeInViewport();
    await page.goto(`${prefix}/activities/#garden`);
    await expect(page.locator("#passes + #garden [data-shop-map]")).toHaveCount(1);
    await expect(page.locator("[data-shop-map]")).toHaveCount(1);
  }
});

test("hover previews, click pins the selected stop, and keyboard close restores the overview", async ({ page }) => {
  await page.goto("/#garden");
  const map = page.locator("[data-shop-map]");
  const fox = map.locator('[data-map-pin="fox"]');
  const goat = map.locator('[data-map-pin="goat"]');
  await fox.hover();
  await expect(map.locator('[data-map-panel="fox"]')).toBeVisible();
  await fox.click();
  await goat.hover();
  await expect(map.locator('[data-map-panel="goat"]')).toBeVisible();
  await map.locator('[data-map-panel="goat"]').hover();
  await expect(map.locator('[data-map-panel="goat"]')).toBeVisible();
  await map.locator("[data-map-heading]").hover();
  await expect(map.locator('[data-map-panel="fox"]')).toBeVisible();
  await expect(fox).toHaveAttribute("aria-pressed", "true");
  await map.locator("[data-map-close]").focus();
  await page.keyboard.press("Enter");
  await expect(map.locator("[data-map-overview]")).toBeVisible();
  await expect(fox).toHaveAttribute("aria-pressed", "false");
  await goat.focus();
  await page.keyboard.press("Enter");
  await expect(map.locator('[data-map-panel="goat"]')).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(map.locator("[data-map-overview]")).toBeVisible();
});

test("map photos scroll, open in the selected album and return focus to the photo", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/activities/#garden");
  const map = page.locator("[data-shop-map]");
  const overview = map.locator("[data-map-overview] [data-activity-gallery]");
  expect(await overview.locator("a").count()).toBeGreaterThan(1);
  await map.getByRole("button", { name: "Scroll photos forward" }).click();
  await expect.poll(() => overview.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await map.getByRole("button", { name: "Scroll photos back" }).click();
  await expect.poll(() => overview.evaluate(el => el.scrollLeft)).toBeLessThan(1);
  await map.getByRole("combobox").selectOption("cafe");
  const gallery = map.locator('[data-map-panel="cafe"] [data-activity-gallery]');
  const photos = gallery.getByRole("link");
  const last = photos.last();
  const count = await photos.count();
  for (const photo of await photos.all()) {
    await photo.focus();
    await expect(photo).toBeInViewport();
  }
  expect(await gallery.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.locator("[data-counter]")).toHaveText(`${count} / ${count}`);
  await expect(dialog.locator("img")).toHaveAttribute("src", await last.evaluate(link => (link as HTMLAnchorElement).href));
  await page.keyboard.press("ArrowRight");
  await expect(dialog.locator("img")).toHaveAttribute("src", await photos.first().evaluate(link => (link as HTMLAnchorElement).href));
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(last).toBeFocused();
});

test("the map's fallback can open full photos without scripting", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/#garden");
  const cafe = page.locator(".map-static-stops > li").filter({ has: page.getByRole("link", { name: "1. Café & Restaurant" }) });
  await cafe.locator("summary").press("Enter");
  const photo = cafe.getByRole("link", { name: /Enlarge photo/ }).first();
  const href = await photo.getAttribute("href");
  const response = page.waitForResponse(response => response.url() === new URL(href!, page.url()).href && response.request().isNavigationRequest());
  await photo.press("Enter");
  expect((await response).headers()["content-type"]).toMatch(/^image\//);
  await context.close();
});

test("opening a photo pins its hover preview while the dialog is in use", async ({ page }) => {
  await page.goto("/activities/#garden");
  const map = page.locator("[data-shop-map]");
  await map.locator('[data-map-pin="goat"]').hover();
  const photo = map.locator('[data-map-panel="goat"] [data-activity-photo]').first();
  await photo.click();
  await expect(map.locator('[data-map-pin="goat"]')).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("dialog").getByRole("button", { name: "ปิดภาพขยาย" }).click();
  await expect(photo).toBeFocused();
});

test("a hovered stop link navigates even when another pin still has keyboard focus", async ({ page }) => {
  for (const viewport of [{ width: 1280, height: 720 }, { width: 1440, height: 1000 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/#garden");
    const map = page.locator("[data-shop-map]");
    await map.locator('[data-map-pin="fox"]').click();
    await map.locator('[data-map-pin="goat"]').hover();
    await map.locator('[data-map-panel="goat"] .cafe-link').click();
    await expect(page).toHaveURL("/activities/#goat-milk");
    await expect(page.locator("#goat-milk h3")).toBeInViewport();
  }
});

test("keyboard activation reaches map details and closing returns to the source control", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/activities/#garden");
  const map = page.locator("[data-shop-map]");
  const fox = map.getByRole("button", { name: "10. Fox House Zone" });
  const panel = map.locator('[data-map-panel="fox"]');
  const select = map.getByRole("combobox", { name: "Pick your next stop" });

  await fox.focus();
  await page.keyboard.press("Enter");
  await expect(panel.getByRole("heading")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(panel.locator("[data-activity-photo]").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(fox).toBeFocused();
  await expect(fox).toBeInViewport();
  await expect(panel).toBeHidden();

  await map.locator("[data-map-zoom]").click();
  await select.selectOption("fox");
  await map.getByRole("button", { name: "Close stop details" }).focus();
  await page.keyboard.press("Enter");
  await expect(select).toBeFocused();
  await expect(select).toBeInViewport({ ratio: 1 });
  await expect(panel).toBeHidden();
});

test("mobile selection and zoom work without overflowing the page", async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const prefix of ["", "/en"]) {
      await page.goto(`${prefix}/#garden`);
      const map = page.locator("[data-shop-map]");
      const bounds = await map.evaluate(async root => {
        const image = root.querySelector<HTMLImageElement>(".shop-map-illustration")!;
        const viewport = root.querySelector<HTMLElement>("[data-map-viewport]")!;
        await image.decode();
        const artwork = image.getBoundingClientRect();
        const board = root.querySelector("[data-map-board]")!.getBoundingClientRect();
        return {
          ratio: image.naturalWidth / image.naturalHeight,
          top: artwork.top - board.top,
          bottom: board.bottom - artwork.bottom,
          verticalScroll: viewport.scrollHeight - viewport.clientHeight,
        };
      });
      expect(bounds.ratio).toBeCloseTo(2095 / 2130, 2);
      expect(bounds.top).toBeCloseTo(0);
      expect(bounds.bottom).toBeCloseTo(0);
      expect(bounds.verticalScroll).toBeLessThanOrEqual(1);
      await map.locator("[data-map-select]").selectOption("indoor");
      await expect(map.locator('[data-map-panel="indoor"]')).toBeVisible();
      await expect(map.locator('[data-map-panel="indoor"] .cafe-link')).toHaveAttribute("href", "#animal-zones");
      if (width < 760) {
        // Measure together: smooth anchor scrolling can move the page between calls.
        const gap = await map.evaluate(el => {
          const image = el.querySelector("[data-map-viewport]")!.getBoundingClientRect();
          const panel = el.querySelector("[data-map-details]")!.getBoundingClientRect();
          return panel.top - image.bottom;
        });
        expect(gap).toBeGreaterThanOrEqual(0);
      }
      await map.locator("[data-map-zoom]").click();
      await expect(map.locator("[data-map-zoom]")).toHaveAttribute("aria-pressed", "true");
      const viewport = map.locator("[data-map-viewport]");
      expect(await viewport.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
      await viewport.evaluate(el => el.scrollTo(el.scrollWidth, el.scrollHeight));
      await expect.poll(() => viewport.evaluate(el => Math.abs(el.scrollHeight - el.clientHeight - el.scrollTop))).toBeLessThanOrEqual(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await map.locator("[data-map-zoom]").click();
      await expect(map.locator('[data-map-panel="indoor"]')).toBeVisible();
      await expect.poll(() => viewport.evaluate(el => el.scrollTop)).toBe(0);
    }
  }
});

test("touch users can select a pin, close it, and select another inside the enlarged map", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto("/#garden");
  const map = page.locator("[data-shop-map]");
  await map.locator('[data-map-pin="fox"]').tap();
  await expect(map.locator('[data-map-panel="fox"]')).toBeVisible();
  await expect(map.locator('[data-map-pin="fox"]')).toHaveAttribute("aria-pressed", "true");
  await map.locator("[data-map-close]").tap();
  await expect(map.locator("[data-map-overview]")).toBeVisible();
  await map.locator("[data-map-zoom]").tap();
  await map.locator('[data-map-pin="rabbit"]').tap();
  await expect(map.locator('[data-map-panel="rabbit"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await context.close();
});

test("every pin can be tapped directly on narrow phones", async ({ browser }) => {
  for (const width of [320, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    await page.goto("/#garden");
    const map = page.locator("[data-shop-map]");
    // Reverse order also checks that an active neighbouring pin does not block the next one.
    const ids = ["parking-rear", "parking", "restroom", "turtle", "desert", "boats", "bridge", "goat", "sweet-garden", "rabbit", "fox", "koi", "lotus", "garden", "little-farm", "alligator-gar", "oracle", "kurama", "indoor", "cafe"];
    const clippedNumbers = await map.locator(".map-pin-number").evaluateAll(numbers => numbers.filter(number => {
      const badge = number.getBoundingClientRect();
      const board = number.closest("[data-map-board]")!.getBoundingClientRect();
      return badge.bottom > board.bottom + .5 || badge.top < board.top - .5;
    }).map(number => number.textContent));
    expect(clippedNumbers).toEqual([]);
    for (const id of ids) {
      await map.locator(`[data-map-pin="${id}"]`).tap({ timeout: 5000 });
      await expect(map.locator(`[data-map-pin="${id}"]`)).toHaveAttribute("aria-pressed", "true");
      await expect(map.locator(`[data-map-panel="${id}"]`)).toBeVisible();
      const numberIsInside = await map.locator(`[data-map-pin="${id}"]`).evaluate(el => {
        const number = el.querySelector(".map-pin-number");
        if (!number) return true;
        const badge = number.getBoundingClientRect();
        const board = el.closest("[data-map-board]")!.getBoundingClientRect();
        return badge.bottom <= board.bottom + .5 && badge.top >= board.top - .5;
      });
      expect(numberIsInside, `${id}: number must not be clipped by the map`).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await context.close();
  }
});
