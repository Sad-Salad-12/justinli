import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";
import {
  getDraggedSlideIndex,
  getSlideStackPosition,
  wrapSlideIndex,
} from "../app/carousel-utils.ts";

async function render() {
  return new Response(await readFile(new URL("../out/index.html", import.meta.url), "utf8"), { headers: { "Content-Type": "text/html" } });
}

test("server-renders the streamlined English portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="en"/i);
  assert.match(html, /<title>Justin Li — Solutions Architect &amp; FDE<\/title>/i);
  assert.match(html, /JUSTIN LI\./);
  assert.match(html, /Work experience/);
  assert.match(html, /Other works/);
  assert.match(html, /New York, NY/);
  assert.doesNotMatch(html, /Business-aware|Built to deliver|Work is more than a file|Let’s solve|DESIGNED FOR THE REAL WORLD|PROJECTS/);
  assert.doesNotMatch(html, /class="contact-email"[^]*?↗/);
  assert.equal((html.match(/class="orbit-satellite/g) ?? []).length, 4);
  assert.doesNotMatch(html, /SCROLL — 01 \/ 03|JUSTIN LI \/ PORTRAIT/);
  assert.match(html, /AI Advertisement Report Automation/);
  assert.match(html, /Verba — AI solution design tool/);
  assert.equal((html.match(/class="experience-project"/g) ?? []).length, 2);
  assert.match(html, /poster="\/justinli\/experience\/ad-report\/report-agent-poster\.jpg"/);
  assert.match(html, /preload="none"/i);
  assert.doesNotMatch(html, /src="\/justinli\/experience\/ad-report\/report-agent-demo\.mp4"/);
  assert.match(html, /autoplay=""/i);
  assert.match(html, /muted=""/i);
  assert.match(html, /loop=""/i);
  assert.match(html, /playsinline=""/i);
  assert.match(html, /controls=""/i);
  assert.match(html, /Generated advertising report slides/);
  assert.match(html, /<iframe[^>]*src="https:\/\/justin\.zl5626\.chatgpt\.site\/verba\/index\.html\?lang=en&amp;parentOrigin=[^" ]+&amp;embed=1&amp;typeface=1"/);
  assert.doesNotMatch(html, /Open full demo|verba-demo-note|verba-demo-toolbar/);
  assert.match(html, /300\+|30\+/);
  assert.match(html, /Users provided feedback/);
  assert.doesNotMatch(html, /Updated September|AI SLIDE LAYOUTS|PREVIEW SLIDES/);
  assert.doesNotMatch(html, /Interface concept|verba-concept|111 indexed chunks/);
  assert.match(html, /src="\/justinli\/justin-shanghai-portrait\.jpg"/);
  assert.match(html, /R&amp;D Project Dashboards/);
  assert.doesNotMatch(html, /class="contact-identity"/);
  assert.match(html, /src="\/justinli\/works\/rd-project-dashboard-lark-base\.png"/);
  assert.doesNotMatch(
    html,
    /REAL PROJECT SNAPSHOT|Select the dashboard to inspect|It should reveal how you think|Selected work turning operational pain points/,
  );
  assert.equal((html.match(/class="work-row"/g) ?? []).length, 1);
  assert.doesNotMatch(
    html,
    /Enterprise Knowledge System|Field Discovery &amp; Validation|Production Readiness/,
  );
  assert.doesNotMatch(html, /sample\.pdf|application\/pdf/);
  assert.doesNotMatch(html, /01 — POSITIONING|BUILT FOR AMBIGUITY|Built in ambiguity/);
  assert.doesNotMatch(html, /class="positioning"/);
  assert.match(html, /href="https:\/\/sad-salad-12\.github\.io\/justinli\/"/);
});

test("keeps bilingual content and hosted assets wired correctly", async () => {
  const [page, content, media, layout, packageJson, nextConfig, demo] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/portfolio-content.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/experience-media.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/verba-demo.tsx", import.meta.url), "utf8"),
  ]);

  const dashboard = new URL(
    "../public/works/rd-project-dashboard-lark-base.png",
    import.meta.url,
  );
  assert.ok((await stat(dashboard)).size > 100_000);
  assert.match(page, /rd-project-dashboard-lark-base\.png/);
  assert.doesNotMatch(page, /sample\.pdf|application\/pdf/);
  assert.match(page, /work-image-preview/);
  assert.match(page, /work-image-modal/);
  assert.match(page, /portfolio-language/);
  assert.match(page, /setLanguage\("en"\)/);
  assert.match(page, /setLanguage\("zh"\)/);
  assert.match(page, /withBasePath\("\/justin-shanghai-portrait\.jpg"\)/);
  assert.match(page, /NEXT_PUBLIC_BASE_PATH/);
  assert.match(content, /headline: "工作经历"/);
  assert.match(content, /headline: "其他作品"/);
  assert.match(content, /美国纽约/);
  assert.match(content, /产品演示/);
  assert.match(content, /生成的幻灯片/);
  assert.doesNotMatch(content, /打开完整试玩/);
  assert.match(content, /Verba — AI 方案设计工具/);
  assert.match(content, /R&D Project Dashboards/);
  assert.match(content, /研发项目仪表盘/);
  assert.doesNotMatch(
    content,
    /JUSTIN LI \/ PORTRAIT|SCROLL — 01 \/ 03|REAL PROJECT SNAPSHOT|Select the dashboard to inspect|It should reveal how you think|Selected work turning operational pain points|李泽霆 \/ 个人照片|向下浏览 — 01 \/ 03|真实项目快照|点击仪表盘即可查看完整大图|它应该让人看见你如何思考|把业务中的重复问题转化为可验证的人工智能产品/,
  );
  assert.doesNotMatch(
    content,
    /Enterprise Knowledge System|Field Discovery & Validation|Production Readiness/,
  );
  assert.doesNotMatch(content, /Built in ambiguity|BUILT FOR AMBIGUITY/);
  assert.match(media, /autoplay|autoPlay/);
  assert.match(media, /muted/);
  assert.match(media, /playsInline/);
  assert.match(media, /prefers-reduced-motion: reduce/);
  assert.match(media, /document\.readyState === "complete"/);
  assert.match(media, /setShouldLoadVideo\(true\)/);
  assert.match(media, /report-agent-poster\.jpg/);
  assert.match(media, /preload="none"/);
  assert.match(media, /createPortal/);
  assert.match(media, /role="dialog"/);
  assert.match(media, /aria-modal="true"/);
  assert.match(media, /event\.key === "Escape"/);
  assert.match(page, /VerbaDemo/);
  assert.match(demo, /<iframe/);
  assert.match(demo, /event\.origin !== demoOrigin/);
  assert.match(demo, /event\.source !== frame\.current\?\.contentWindow/);
  assert.doesNotMatch(page + media, /VerbaConcept|VerbaSystemVisual/);

  assert.match(demo, /https:\/\/justin\.zl5626\.chatgpt\.site/);
  assert.match(demo, /parentOrigin=https%3A%2F%2Fsad-salad-12\.github\.io/);
  assert.doesNotMatch(media, /\.gif/);
  assert.match(layout, /sad-salad-12\.github\.io\/justinli/);
  assert.match(packageJson, /next build/);
  assert.match(nextConfig, /output:\s*"export"/);
  assert.match(nextConfig, /basePath/);
});

test("packages both silent demos, their posters and all eight report outputs without the GIF", async () => {
  const mediaDirectory = new URL("../public/experience/ad-report/", import.meta.url);
  for (const suffix of ["", "-en"]) {
    const video = await readFile(new URL(`report-agent-demo${suffix}.mp4`, mediaDirectory));
    const poster = await readFile(new URL(`report-agent-poster${suffix}.jpg`, mediaDirectory));
    assert.ok(video.length < 20_000_000);
    assert.equal(video.toString("ascii", 4, 8), "ftyp");
    const moov = video.indexOf("moov");
    const mdat = video.indexOf("mdat");
    assert.ok(moov > 0 && mdat > moov, "MP4 metadata must precede media for streaming");
    const metadata = video.subarray(moov, mdat);
    assert.ok(metadata.includes("vide") && metadata.includes("avc1"));
    assert.ok(!metadata.includes("soun"), "demo must have no audio track");
    assert.equal(mdat - 4 + video.readUInt32BE(mdat - 4), video.length, "incomplete MP4 payload");
    assert.ok(poster.length < 200_000);
    assert.equal(poster.readUInt16BE(0), 0xffd8);
  }
  const slides = ["01", "02", "03", "04", "05", "06", "07", "08"].map(
    (number) => new URL(`slide-${number}.jpg`, mediaDirectory),
  );

  for (const slide of slides) await access(slide);

  await assert.rejects(access(new URL("report-agent-demo.gif", mediaDirectory)));
});

test("wraps carousel navigation and only changes slides after a real drag", () => {
  assert.equal(wrapSlideIndex(-1, 8), 7);
  assert.equal(wrapSlideIndex(8, 8), 0);
  assert.equal(getDraggedSlideIndex(0, -60, 8), 1);
  assert.equal(getDraggedSlideIndex(0, 60, 8), 7);
  assert.equal(getDraggedSlideIndex(2, 20, 8), 2);
  assert.equal(getSlideStackPosition(0, 0, 8), "active");
  assert.equal(getSlideStackPosition(1, 0, 8), "next");
  assert.equal(getSlideStackPosition(2, 0, 8), "after");
  assert.equal(getSlideStackPosition(3, 0, 8), "hidden");
});

test("keeps retained sections white and the final contact section dark", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(css, /\.experience\s*\{[^}]*background:\s*var\(--white\)/s);
  assert.match(
    css,
    /\.experience\s*\{[^}]*padding-top:\s*clamp\(64px,\s*6\.5vw,\s*96px\)/s,
  );
  assert.match(
    css,
    /\.section-head\s*\{[^}]*margin-bottom:\s*clamp\(36px,\s*3\.8vw,\s*60px\)/s,
  );
  assert.match(css, /\.work\s*\{[^}]*background:\s*var\(--white\)/s);
  assert.match(css, /\.contact\s*\{[^}]*background:\s*var\(--ink\)/s);
  assert.match(css, /\.experience-head h2 span\s*\{[^}]*color:\s*var\(--blue\)/s);
  assert.match(css, /\.work-image-preview\s*\{/);
  assert.match(css, /\.work-image-modal\s*\{/);
  assert.doesNotMatch(css, /\.document-cover|\.pdf-modal/);
});

test("opens immediately without a first-visit intro", async () => {
  const [html, page, layout, typeface] = await Promise.all([
    render().then((response) => response.text()),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/typeface.css", import.meta.url), "utf8"),
  ]);
  assert.doesNotMatch(html + page + layout, /IntroOverlay|intro-overlay|introGate|__introStarted|portfolio-intro-seen|Skip intro/);
  assert.match(typeface, /animation: none !important/);
  assert.match(typeface, /Rhymes Text/);
  assert.match(layout, /typeface\.css/);
});

test("keeps the enlarged portrait and omits retired sections", async () => {
  const [html, css] = await Promise.all([
    render().then((response) => response.text()),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(html, /id="positioning-title"|id="capabilities"|id="approach"/);
  assert.match(css, /\.hero-portrait\s*\{[^}]*width:\s*clamp\(310px,\s*26vw,\s*430px\)/s);
  assert.match(css, /\.portrait-frame\s*\{[^}]*border-radius:\s*clamp\(/s);
  assert.match(css, /\.portrait-orbit\s*\{[^}]*width:\s*142%/s);
  assert.doesNotMatch(css, /\.hero-index|\.hero-portrait figcaption|\.library-note/);
});

test("keeps scroll feedback while rendering section content immediately", async () => {
  const [html, page, media, css] = await Promise.all([
    render().then((response) => response.text()),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/experience-media.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(html, /class="scroll-progress"/);
  assert.doesNotMatch(page, /--scroll-progress/);
  assert.match(page, /requestAnimationFrame/);
  assert.doesNotMatch(page, /root\.classList\.add\("motion-ready"\)/);
  assert.doesNotMatch(page, /document\.querySelectorAll<HTMLElement>\("\[data-reveal\]"\)/);
  assert.match(css, /\.site-header\.is-scrolled/);
  assert.match(css, /\.motion-ready \.experience-row\[data-reveal\]/);
  assert.match(css, /\.verba-cycle-nodes > li:nth-child\(6\)/);
  assert.match(css, /@media \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(media, /intersectionRatio >= 0\.24/);
  assert.match(media, /visibilityObserver\.disconnect\(\)/);
});

test("keeps the demo dominant on desktop and stacks media on phones", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(
    css,
    /\.ad-report-media\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1\.78fr\)\s*minmax\(300px,\s*1fr\)/s,
  );
  assert.match(css, /\.output-lightbox-dialog\s*\{[^}]*width:\s*min\(80vw,\s*1280px\)/s);
  assert.match(css, /@media \(max-width:\s*700px\)[\s\S]*?\.ad-report-media\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.match(css, /@media \(max-width:\s*700px\)[\s\S]*?\.output-lightbox-dialog\s*\{[^}]*width:\s*92vw/s);
  assert.match(css, /body\.modal-open\s*\{[^}]*overflow:\s*hidden/s);
  assert.match(css, /\.demo-video-frame\s*\{[^}]*aspect-ratio:\s*1600\s*\/\s*1018/s);
  assert.match(css, /\.demo-video-frame video\s*\{[^}]*object-position:\s*center top/s);
  assert.match(css, /\.verba-cycle-canvas\s*\{[^}]*display:\s*grid/s);
  assert.match(css, /\.verba-cycle-canvas\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.match(css, /\.verba-cycle-nodes\s*\{[^}]*grid-template-columns:\s*repeat\(3,/s);
  assert.doesNotMatch(css, /verba-arrow-loop|verba-cycle-band|verba-cycle-heads|verba-cycle-core/);
  assert.match(css, /@media \(max-width:\s*700px\)[\s\S]*?\.verba-cycle-nodes\s*\{[^}]*grid-template-columns:\s*repeat\(2,/s);
  assert.match(css, /\.experience-project:last-child\s*\{[^}]*padding-bottom:\s*clamp\(28px,\s*3vw,\s*44px\)/s);
  assert.match(css, /\.work\s*\{[^}]*padding-top:\s*clamp\(52px,\s*6vw,\s*84px\)/s);
});

test("keeps the design-reference variant isolated and motion-accessible", async () => {
  const [layout, page, media, variant] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/experience-media.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/variant-v2.css", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /import\s+"\.\/variant-v2\.css"/);
  assert.match(variant, /--v2-sans:/);
  assert.match(variant, /--v2-serif:/);
  assert.doesNotMatch(variant, /SFMono|Roboto Mono|monospace/);
  assert.match(variant, /Two-family hierarchy/);
  assert.match(
    variant,
    /\.hero-statement > p\s*\{[^}]*font-size:\s*1rem/s,
  );
  assert.match(variant, /\.primary-link,[\s\S]*?font-size:\s*0\.875rem/);
  assert.match(variant, /\.experience-bullets\s*\{[^}]*font-size:\s*1rem/s);
  assert.match(variant, /--v2-name-scale-x:\s*0\.84/);
  assert.match(
    variant,
    /\.hero-name,[\s\S]*?font-size:\s*clamp\(128px,\s*15\.62vw,\s*289px\)/,
  );
  assert.match(variant, /scaleX\(var\(--v2-name-scale-x\)\)/);
  assert.match(variant, /\.site-header\s*\{[^}]*border-radius:\s*14px/s);
  assert.match(variant, /@keyframes v2-name-in/);
  assert.match(variant, /@keyframes v2-portrait-in/);
  assert.doesNotMatch(variant, /Scroll appearance logic/);
  assert.match(variant, /Scrolling content stays immediately readable/);
  assert.match(variant, /\.carousel-controls\s*\{[^}]*display:\s*flex/s);
  assert.match(variant, /\.carousel-controls\s*\{[^}]*border-bottom:\s*1px solid var\(--line\)/s);
  assert.match(variant, /\.carousel-active-title\s*\{/);
  assert.match(media, /className="carousel-controls"[\s\S]*?className="output-stack"/);
  assert.doesNotMatch(media, /className="carousel-caption"/);
  assert.match(variant, /@media \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(page, /--v2-name-shift/);
  assert.match(page, /--v2-hero-fade/);
  assert.match(page, /data-reveal="title"/);
  assert.match(page, /data-reveal="project"/);
  assert.match(page, /data-reveal="media"/);
  assert.match(media, /data-reveal="media"/);
  assert.doesNotMatch(variant, /#[0-9a-f]{3,8}\b/i);
});

test("uses collision-free iPad and iPhone proportions", async () => {
  const [page, variant] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/variant-v2.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /\(max-width: 700px\) 68vw/);
  assert.match(variant, /@media \(min-width: 701px\) and \(max-width: 980px\)/);
  assert.match(
    variant,
    /@media \(max-width: 700px\)[\s\S]*?\.hero-copy\s*\{[^}]*display:\s*contents/s,
  );
  assert.match(
    variant,
    /@media \(max-width: 700px\)[\s\S]*?\.hero-portrait\s*\{[^}]*position:\s*relative/s,
  );
  assert.match(
    variant,
    /@media \(max-width: 700px\)[\s\S]*?\.experience-row\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s,
  );
  assert.match(
    variant,
    /@media \(max-width: 700px\)[\s\S]*?\.verba-cycle-nodes\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s,
  );
  assert.match(variant, /min-height:\s*max\(760px,\s*100svh\)/);
});

test("applies the alignment, frame and label refinements last", async () => {
  const [html, layout, css] = await Promise.all([
    render().then((response) => response.text()),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/refinements.css", import.meta.url), "utf8"),
  ]);

  // Loaded after every other stylesheet so its overrides win.
  assert.match(layout, /typeface\.css";\s*import "\.\/refinements\.css";/);
  assert.match(css, /--project-columns:\s*minmax\(0,\s*1\.55fr\)\s*minmax\(0,\s*1fr\)/);
  assert.match(css, /main \.section-head h2,[^{]*\{[^}]*grid-column:\s*1 \/ -1/s);
  assert.match(css, /main \.experience-identity\s*\{[^}]*grid-column:\s*1/s);
  assert.match(css, /main \.tableau-preview\s*\{[^}]*border-radius:\s*var\(--frame-radius\)/s);
  assert.match(css, /--body-text:/);

  // Small numbers are plain text; only Verba keeps the large metrics.
  assert.equal((html.match(/class="experience-metrics"/g) ?? []).length, 1);
  assert.match(html, /2 alpha versions · 1-month build cycle/);
  assert.doesNotMatch(html, /ALPHA VERSIONS|PRODUCT DEMO|GENERATED SLIDES|AGENT RUNS|LARK BASE|BACK TO TOP|SOLUTIONS × FDE/);
  assert.doesNotMatch(html, /[↘↗↑↓]/);

  // Removed small print: category labels, feature pills, badges and the footer byline.
  assert.doesNotMatch(html, /class="work-features"|class="work-image-index"|class="selected-project-note"/);
  assert.doesNotMatch(html, /AI product development|click to inspect|Coursework · static image/);
  assert.match(html, /Static Tableau dashboard for a Data Science course/);
  assert.match(css, /main \.experience-meta\s*\{[^}]*font-size:\s*1\.0625rem/s);
  assert.match(css, /main \.language-switch-thumb\s*\{[^}]*width:\s*76px/s);
});

test("uses field terms instead of literal translations in the Chinese copy", async () => {
  const [content, projects] = await Promise.all([
    readFile(new URL("../app/portfolio-content.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/selected-projects.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(content, /李泽霆 — 解决方案架构师 & FDE/);
  assert.match(content, /AI 广告报告自动化项目/);
  assert.match(content, /few-shot 示例/);
  assert.match(content, /2 个 Alpha 版 · 1 个月开发周期/);
  assert.match(content, /Forward Deployed Engineer（FDE）/);
  assert.match(projects, /法务与合规工作台/);
  assert.doesNotMatch(content + projects, /前线部署|人工智能广告|少样本|内测版本|智能体运行次数|流水线|系统 mock/);
});
