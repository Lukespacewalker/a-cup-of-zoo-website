import { chromium, expect } from "@playwright/test";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const browser=await chromium.launch(); const page=await browser.newPage({reducedMotion:"reduce"});
const folder = await mkdtemp(join(tmpdir(), "cup-of-zoo-home-layout-"));
const ratio=(a,b)=>{const lum=c=>{let x=c.match(/\d+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*x[0]+.7152*x[1]+.0722*x[2]};const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const results=[];
for(const [name,width,height,path,theme] of [
 ["home-en-desktop",1440,1000,"/en/","light"],["home-en-mobile",390,844,"/en/","light"],
 ["home-wide",1920,1080,"/","light"],["home-dark",1440,1000,"/","dark"],["home-small",320,900,"/","light"],
 ["home-tablet-en",768,1000,"/en/","light"],["home-zoom-reflow",720,500,"/en/","light"]
]){
 await page.setViewportSize({width,height});await page.goto("http://127.0.0.1:4321"+path);
 await page.evaluate(t=>{localStorage.setItem("cup-theme",t);document.documentElement.dataset.theme=t},theme);
 await page.evaluate(()=>document.fonts.ready);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
 await page.screenshot({path:folder+"/"+name+"-fold.png"});
 results.push({name,width,height,path,theme,overflow:false});
}
await page.setViewportSize({width:1440,height:1000});await page.goto("http://127.0.0.1:4321/");
await page.evaluate(()=>document.fonts.ready);
const cafe = page.locator(".home-cafe");
await cafe.scrollIntoViewIfNeeded();
await cafe.locator("img").evaluateAll(images => Promise.all(images.map(image => image.decode())));
await page.screenshot({ path: join(folder, "cafe-desktop.png") });
for (const selector of [".home-cafe h2", ".home-cafe-copy p", ".home-cafe .cafe-link"]) {
  const colors = await page.locator(selector).evaluate(element => ({
    color: getComputedStyle(element).color,
    background: getComputedStyle(document.body).backgroundColor,
  }));
  const contrast = ratio(colors.color, colors.background);
  expect(contrast).toBeGreaterThanOrEqual(4.5);
  results.push({ selector, contrast });
}
await page.setViewportSize({ width: 390, height: 844 });
await cafe.scrollIntoViewIfNeeded();
await page.screenshot({ path: join(folder, "cafe-mobile.png") });
console.log(JSON.stringify({ folder, results }, null, 2));
await browser.close();

