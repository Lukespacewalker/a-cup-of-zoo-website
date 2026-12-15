import { expect, test } from "@playwright/test";

test("former website links redirect once to real destinations, preserving query and locale", async ({ request }) => {
  for (const prefix of ["", "/en"]) {
    for (const [old, next, hash] of [
      ["services", "/activities/", ""],
      ["faq", "/visit/", "#faq"],
      ["contact", "/visit/", "#visit-location"],
      ["about", "/", ""],
      ["blog", "/news/", ""],
      ["gallery", "/cafe/", "#cafe-gallery-title"],
    ]) {
      const query = "?utm_source=search&ref=one%20two";
      const response = await request.get(`${prefix}/${old}/${query}`, { maxRedirects: 0 });
      expect(response.status()).toBe(301);
      const path = (old === "blog" ? "" : prefix) + next;
      expect(response.headers().location).toBe(path + query + hash);
      const destination = await request.get(path + query, { maxRedirects: 0 });
      expect(destination.status()).toBe(200);
      if (hash) expect(await destination.text()).toContain(`id="${hash.slice(1)}"`);
    }
  }
  expect((await request.get("/services/missing/")).status()).toBe(404);
});

for (const prefix of ["", "/en"]) {
  test(`FAQ controls and structured data match the visitor brief in ${prefix || "Thai"}`, async ({ page }) => {
    await page.setViewportSize({ width: prefix ? 1440 : 320, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(prefix + "/visit/");
    await page.locator(".visit-jump a[href='#faq']").click();
    await expect(page.locator("#faq-title")).toBeInViewport();
    const faq = page.locator("#faq");
    await expect(faq.getByRole("heading", { level: 3 })).toHaveCount(4);
    const rows = await faq.locator("details").evaluateAll(elements => elements.map(el => ({
      name: el.querySelector("summary")!.textContent!.trim(),
      answer: el.querySelector("p")!.textContent!.trim(),
    })));
    expect(rows).toHaveLength(12);
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    const data = scripts.map(raw => JSON.parse(raw));
    expect(data.find(entry => entry["@type"] === "CafeOrCoffeeShop").telephone).toBe("+66659956963");
    expect(scripts.join("")).not.toMatch(/66894246908|66850664451/);
    expect(data.find(entry => entry["@type"] === "FAQPage").mainEntity).toEqual(rows.map(({ name, answer }) => ({
      "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: answer },
    })));
    const expected = prefix
      ? [/3.*more than 50/, /free/, /buses and vans/, /breed.*weight.*leash.*stroller/, /indoor café.*outdoor garden/, /no extra charge/, /no entrance fee/, /under 100 cm.*adult/, /more than 10/, /Tuesday.*10:00–19:00.*holiday/, /cash and bank transfers/, /rocky.*wheelchair/]
      : [/3 โซน.*มากกว่า 50 คัน/, /ฟรี/, /รถบัสและรถตู้/, /ทุกประเภท.*สายพันธุ์.*น้ำหนัก.*สายจูง.*รถเข็น/, /คาเฟ่ในร่ม.*สวนกลางแจ้ง/, /ฟรี/, /ไม่มีค่าเข้า/, /ต่ำกว่า 100 ซม.*ผู้ปกครอง/, /มากกว่า 10 ท่าน/, /วันอังคาร.*10:00–19:00.*วันหยุดนักขัตฤกษ์/, /เงินสดและเงินโอน/, /สวนหิน.*วีลแชร์/];
    for (const [index, pattern] of expected.entries()) {
      const item = faq.locator("details").nth(index);
      await item.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(item.locator("p")).toBeVisible();
      await expect(item.locator("p")).toHaveText(pattern);
    }
    await expect(faq.locator("details[open]")).toHaveCount(12);
    await page.keyboard.press("Space");
    await expect(faq.locator("details[open]")).toHaveCount(11);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await faq.locator("#faq-hours a").click();
    await expect(page.locator("#holiday-calendar")).toBeVisible();
  });

  test(`FAQ previews and footer lead to the full list without JavaScript in ${prefix || "Thai"}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
    await context.route("https://www.google.com/maps?**", route => route.abort());
    const page = await context.newPage();
    for (const path of ["/", "/activities/"]) {
      await page.goto(prefix + path + "#faq", { waitUntil: "domcontentloaded" });
      const faq = page.locator("#faq");
      await expect(faq.locator("details")).toHaveCount(path === "/" ? 6 : 4);
      await faq.locator("summary").first().click();
      await expect(faq.locator("details p").first()).toBeVisible();
      await expect(page.locator('footer a[href$="/visit/#faq"]')).toHaveAttribute("href", prefix + "/visit/#faq");
      const markup = (await page.locator('script[type="application/ld+json"]').allTextContents()).join("");
      expect(markup).not.toContain("FAQPage");
      if (path === "/") expect(JSON.parse(markup).telephone).toBe("+66659956963");
      await faq.locator(".faq-more").click();
      await expect(page).toHaveURL(prefix + "/visit/#faq");
      await expect(page.locator("#faq-title")).toBeInViewport();
    }
    await context.close();
  });
}
