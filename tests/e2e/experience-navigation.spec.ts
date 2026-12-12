import { expect, test } from "@playwright/test";

test("the homepage guides visitors from the animals to activities, passes and arrival in either language", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const prefix of ["", "/en"]) {
      const home = prefix + "/";
      await page.goto(home);
      const nav = page.locator("[data-hero-actions]");
      if (width === 320 && !prefix) {
        await page.evaluate(() => document.fonts.ready);
        const labels = nav.getByRole("link");
        await expect(labels).toHaveText(["รู้จักน้องสัตว์", "แผนผังร้าน", "ดูแพ็กเกจ", "เวลาและที่ตั้ง"]);
        expect(await labels.evaluateAll(links => links.map(link => {
          const range = document.createRange();
          range.selectNodeContents(link.firstChild!);
          return range.getClientRects().length;
        }))).toEqual([1, 1, 1, 1]);
      }
      const anchors = ["#animal-family", "#garden", "#passes", "#visit-guide"];
      expect(await nav.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href")))).toEqual(anchors);
      expect(await page.locator(anchors.join(",")).evaluateAll(sections => sections.map(section => "#" + section.id))).toEqual(anchors);
      await expect(page.locator(".hero-eyebrow")).toHaveText("A Cup of Zoo · Pet-friendly café");
      await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(prefix
        ? "What’s good to eat today? Friends are waiting"
        : "วันนี้กินอะไรดี… มีเพื่อนรออยู่");
      const introduction = page.locator(".hero-lede");
      await expect(introduction).toContainText(prefix ? "café for animal lovers" : "คาเฟ่สำหรับคนรักสัตว์");
      await expect(introduction).toContainText(prefix ? "Khlong 6, Pathum Thani" : "คลอง 6 ปทุมธานี");
      await expect(introduction).toContainText(prefix ? "dogs, cats and exotic animals" : "น้องหมา น้องแมว และสัตว์เอ็กโซติก");
      await expect(introduction.locator('a[href="#pet-friendly"]')).toHaveAccessibleName(prefix
        ? "Bring your pet along, too."
        : "พาสัตว์เลี้ยงที่บ้านมาด้วยได้นะ");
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
      const weekly = page.locator("#visit-hours .hours").getByRole("listitem");
      await expect(weekly).toHaveCount(1);
      await expect(weekly).toContainText(prefix ? "Open every day except Tuesday" : "เปิดทุกวัน ยกเว้นวันอังคาร");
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
        await nav.locator('a[href="#passes"]').click();
        await expect(page).toHaveURL(home + "#passes");
        await expect(page.locator("[data-home-overview]")).not.toBeInViewport();
        await expect(page.locator(".sticky-cta")).toBeVisible();
        await page.locator(".sticky-cta .visit-link").click();
        await expect(page).toHaveURL(home + "#visit-guide");
        await expect(guide).toBeInViewport();
      }
    }
  }
});

test("mobile visit shortcuts use the latest homepage visibility update", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    const NativeObserver = window.IntersectionObserver;
    window.IntersectionObserver = class extends NativeObserver {
      constructor(private readonly notify: IntersectionObserverCallback, options?: IntersectionObserverInit) {
        super(notify, options);
      }

      override observe(target: Element) {
        if (!target.matches("[data-home-overview]")) {
          super.observe(target);
          return;
        }
        document.addEventListener("test-home-overview-intersections", (event) => {
          const ratios = (event as CustomEvent<number[]>).detail;
          const entries = ratios.map((intersectionRatio) => ({ intersectionRatio, target })) as IntersectionObserverEntry[];
          this.notify(entries, this);
        });
        this.notify([{ intersectionRatio: 1, target }] as IntersectionObserverEntry[], this);
      }
    };
  });

  await page.goto("/#passes");
  const shortcuts = page.locator(".sticky-cta");
  await expect(shortcuts).toBeHidden();
  await page.evaluate(() => document.dispatchEvent(new CustomEvent("test-home-overview-intersections", { detail: [1, 0] })));
  await expect(shortcuts).toBeVisible();
  await page.evaluate(() => document.dispatchEvent(new CustomEvent("test-home-overview-intersections", { detail: [0, 1] })));
  await expect(shortcuts).toBeHidden();
});

test("the home arrival guide links to the complete holiday calendar in the selected language", async ({ page }) => {
  for (const prefix of ["", "/en"]) {
    await page.goto(`${prefix}/visit/#visit-hours`);
    const schedule = page.locator("#visit-hours");
    const disclosure = schedule.locator("details.hours-exceptions");
    const summary = disclosure.locator("summary");
    const calendar = disclosure.locator("#holiday-calendar");
    await expect(summary).toHaveText(prefix ? "We’re open on these public holidays, too" : "วันหยุดนักขัตฤกษ์นี้ ร้านก็เปิดด้วยนะ");
    await expect(disclosure).toHaveJSProperty("open", false);
    await expect(calendar).toBeHidden();
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(calendar).toBeVisible();
    await page.keyboard.press("Space");
    await expect(calendar).toBeHidden();

    await page.goto(prefix + "/#visit-guide");
    await page.locator('#visit-hours a[href$="/visit/?holidays=open#holiday-calendar"]').click();
    await expect(page).toHaveURL(`${prefix}/visit/?holidays=open#holiday-calendar`);
    await expect(calendar).toBeVisible();
    const holidayGroup = calendar.locator(".holiday-group");
    await expect(holidayGroup).toHaveCount(1);
    await expect(holidayGroup.getByRole("heading")).toHaveText(prefix ? "10:00–19:00 2027" : /10:00–19:00.*2570/);
    await expect(holidayGroup.locator('li:has(time[datetime="2027-01-01"])')).toContainText(prefix ? "New Year’s Day" : "วันขึ้นปีใหม่");
    await expect(schedule.getByRole("link", { name: /Facebook/i })).toHaveCount(0);
  }
});
