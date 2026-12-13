const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const variant = document.body.className;
const query = new URLSearchParams(location.search);
let lang = window.portfolioLanguage?.initial ?? (query.get("lang") === "en" ? "en" : "zh");
let pinnedLanguage = /^(zh|en)$/i.test(query.get("lang"));
const tr = (zh, en) => '<span lang="zh">' + zh + '</span><span lang="en">' + en + "</span>";
const text = (pair) => pair[lang === "zh" ? 0 : 1];
const nameTag = tr("李泽霆", "Justin Li"),
  city = tr("纽约", "New York"),
  work = tr("精选项目", "Selected work"),
  contact = tr("联系我", "Contact");
const portrait = '<img class="portrait" src="justin-shanghai-portrait.jpg" alt="Justin Li">';
const role = tr("AI 产品与方案设计", "AI product & solution design");
const pitch = tr(
  "我设计 AI 工具，帮学生申请实习，也帮市场和销售团队准备报告与提案。",
  "I design AI tools for internship applications, ad reporting and sales outreach.",
);
const action = '<a class="cta" href="#p7">InternFinder <span>↗</span></a>';
const aiLink = '<a class="aiLink" href="#p1">' + tr("试试销售助手", "Try the sales assistant") + " ↗</a>";
const clock = "<time></time>";
const pin = '<span class="pin"></span>';
const accent = (word) => "<em>" + word + Art.underline + "</em>";
const reportPath = "experience/ad-report/";
const shots = [
  "justin-shanghai-portrait.jpg",
  reportPath + "slide-01.jpg",
  reportPath + "slide-03.jpg",
  reportPath + "slide-07.jpg",
];
const chapters = [
  ["上海 · 人像", "Shanghai · Portrait"],
  ["广告周报 · 封面", "Ad report · Cover"],
  ["广告周报 · 创意分析", "Ad report · Creative"],
  ["广告周报 · 受众分析", "Ad report · Audience"],
];
const hero = {
  a: `<div class="artboard">${Art.skyline()}</div>
 <div class="intro"><div class="location">${pin}${city}　${clock}</div>
 <h1>${tr("你好，我是 " + portrait + " " + accent("李泽霆"), "Hi, I’m " + portrait + " " + accent("Justin Li"))}</h1>
 <p>${tr("我设计 AI 产品，帮学生申请实习，<br>帮市场和销售团队准备报告与提案。", "I design AI tools for internship applications,<br> ad reporting and sales outreach.")}</p>
 <div class="actions">${action}${aiLink}</div></div>
 <div class="cities">${tr("上海", "Shanghai")}<span>31° N</span></div><div class="cities east">${tr("纽约", "New York")}<span>40° N</span></div>`,
  b: `<div class="intro"><div class="location">${pin}${city}　${clock}</div>
 <h1>${tr("我是<br><em>李泽霆</em>", "I’m<br><em>Justin Li</em>")}<i>.</i></h1>
 <p>${tr("我设计的 AI 工具帮学生少填几遍申请表，<br>也帮市场团队把每周的投放数据做成报告。", "I design AI tools that fill out internship applications <br>and turn campaign data into weekly reports.")}</p>
 <div class="actions">${action}${aiLink}</div></div>
 <figure class="film"><div class="filmview">${portrait}<div class="ticks"></div><div class="frameno">01 / 04</div></div>
 <figcaption><span class="caption">${tr(...chapters[0])}</span><div>${shots.map((url, i) => `<button data-shot="${i}" aria-pressed="${i === 0}"><img alt="${i + 1}" src="${url}"></button>`).join("")}</div></figcaption></figure>`,
  c: `<div class="bio">${portrait}<div><h1>${nameTag}</h1><small>${city}　/　${role}</small></div></div><p>${pitch}</p><div class="actions">${aiLink}</div>`,
  d: `${Art.hills()}<div class="intro"><div class="location">${city}　/　${clock}</div><h1>${nameTag}</h1>
 <p>${tr("AI 产品设计　·　求职、广告与销售", "AI tools for job seekers, marketers and sales teams")}</p></div>
 <div class="actions">${action}${aiLink}</div>`,
};
const study = document.body.dataset.study;
if (study === "h") hero.a = riverHero();
else if (study) hero.a = edition(study, { tr, clock, portrait, action, aiLink });
const projects = [
  [
    ["广告周报自动生成", "Automated ad reports"],
    [
      "把 Meta 和 Google Ads 的周数据导入工具，生成可编辑的 PowerPoint 周报。",
      "Turn a week of Meta and Google Ads data into an editable PowerPoint report.",
    ],
    ["产品负责人 · 2025 年 5–8 月", "Product lead · May–Aug 2025"],
  ],
  [
    ["飞书销售助手", "Feishu Sales Assistant"],
    [
      "从覆盖 26 个行业的 784 篇公开资料中查找案例，起草邀约或回应客户顾虑。",
      "Search 784 public documents across 26 industries to draft outreach or address objections.",
    ],
    ["混合检索 · 模型微调", "Hybrid search · Fine-tuning"],
  ],
  [
    ["Verba · 飞书 AI 解决方案助手", "Verba · Feishu AI Solutions"],
    [
      "输入客户需求，Verba 检索飞书公开案例，生成实施方案和三页演示。展开引用即可核对原文和页码。",
      "Verba matches a client brief to published Feishu cases and drafts an implementation plan and three slides. Open citations to check the source passages and page numbers.",
    ],
    ["售前方案 · 案例检索", "Presales · Case retrieval"],
  ],
  [
    ["法务与合规工作台", "Legal operations"],
    [
      "用飞书把合同模板、合规任务和制度通知放在一起。",
      "One Lark workspace for contract templates, compliance tasks and policy updates.",
    ],
    ["飞书 · 原型", "Lark · Prototype"],
  ],
  [
    ["广告投放看板", "Ad dashboard"],
    [
      "切换法国、意大利和英国市场，对比搜索广告与 P-Max 的表现。按 ROAS 排序，找出回报最高的广告组。",
      "Compare Search and P-Max across France, Italy and the UK. Sort by ROAS to find the highest-return ad groups.",
    ],
    ["交互看板 · 模拟数据", "Interactive dashboard · Sample data"],
  ],
  [
    ["研发进度看板", "R&D tracker"],
    [
      "按优先级和负责人查看任务，找出进度滞后的环节。",
      "Review tasks by priority and team to see where work is slowing down.",
    ],
    ["飞书多维表格", "Lark Base"],
  ],
  [
    ["供应商分析", "Supplier analysis"],
    [
      "对照月度销售趋势、订单来源和供应商分布。",
      "Compare monthly sales with the locations of orders and suppliers.",
    ],
    ["Tableau · 课程项目", "Tableau · Coursework"],
  ],
  [
    ["InternFinder", "InternFinder"],
    [
      "在美国找实习，投十家公司不用填十遍资料。上传简历、选好岗位后，InternFinder 自动填表，缺少信息时再向你确认。",
      "For international students seeking US internships. Upload a résumé, choose roles and let InternFinder fill the forms. It pauses to ask when details are missing.",
    ],
    ["AI 实习申请助手 · 桌面应用", "AI internship assistant · Desktop app"],
  ],
];
if (study) {
  projects[7][1] = [
    "InternFinder 根据简历匹配实习岗位，打开申请页并自动填表。资料不全时，它会停下来请用户补充，用户也可以随时接手。",
    "InternFinder matches a résumé to openings and fills out forms in the browser. If information is missing, it pauses for an answer. The applicant can take over at any point.",
  ];
  projects[7][2] = ["浏览器自动化 · 桌面智能体", "Browser automation · Desktop agent"];
  projects[0][1] = [
    "选中一周的投放数据文件夹，系统识别 8 类数据，核对花费、销售额和 ROAS，生成 8 页可编辑的 PowerPoint 周报。",
    "Choose a folder of weekly ad exports. The tool checks spend, sales and ROAS across eight inputs and builds an editable eight-slide PowerPoint report.",
  ];
  projects[1][1] = [
    "从 26 个行业的 784 篇公开资料中检索案例，起草邀约或回应异议。每条建议都能回到原文核对。",
    "Search 784 public documents across 26 industries, draft outreach and check the cited sources before replying.",
  ];
}
// Stable project IDs preserve the original seven deep links.
const featured = 7;
const order =
  study === "h"
    ? [...reelIds, 3, 5, 6]
    : [featured, ...projects.map((_, id) => id).filter((id) => id !== featured)];
const position = (id) => order.indexOf(id);
const nextId = (id) => order[(position(id) + 1) % order.length];
const pad = (n) => String(n).padStart(2, "0");
const report = "experience/ad-report/";
const gallery = (id, n) =>
  '<div class="gallery" data-id="' +
  id +
  '" data-count="' +
  n +
  '"><button class="zoom"><img loading="lazy"><span>⤢</span></button>' +
  (n > 1
    ? '<div class="pager"><button data-dir="-1">←</button><span aria-live="polite"></span><button data-dir="1">→</button></div>'
    : "") +
  "</div>";
const demos = ["", "sales.html?v=11", "https://justin.zl5626.chatgpt.site/verba/index.html"];
const chapterTimes = [
  [0, "开场", "Intro"],
  [12.48, "解析简历", "Résumé"],
  [18.72, "搜索岗位", "Search"],
  [25.44, "填写申请", "Apply"],
  [40.8, "补充回答", "Questions"],
  [47.04, "跟踪进度", "Tracking"],
];
function content(i) {
  if (i === featured)
    return `<div class="finder-player">
 <video id="finderDemo" controls preload="metadata" playsinline></video>
 <div class="finder-steps">${chapterTimes.map(([time, zh, en]) => `<button data-time="${time}"><span>00:${pad(Math.floor(time))}</span>${tr(zh, en)}</button>`).join("")}</div></div>`;

  if (!i)
    return (
      '<video id="reportDemo" muted controls playsinline preload="metadata"></video><details><summary>' +
      tr("查看 8 页周报", "View all 8 slides") +
      "</summary>" +
      gallery(0, 8) +
      "</details>"
    );
  if (i < 3)
    return (
      '<div class="demo"><div class="symbol" aria-hidden="true">' +
      (i === 1 ? "✦" : "v.") +
      '</div><div><button class="cta launch">' +
      tr("在此体验", "Launch demo") +
      ' ↗</button><a class="external" target="_blank" rel="noopener">' +
      tr("新窗口打开", "Open in new tab") +
      " ↗</a></div><small>" +
      (i === 1
        ? tr(
            "中文演示。首次生成回答可能需要约一分钟。",
            "Chinese demo. The first response may take about a minute.",
          )
        : tr(
            "可试用餐饮、销售和教育场景的中英文样例。",
            "Explore restaurant, sales and education examples in English or Chinese.",
          )) +
      "</small></div>"
    );
  if (i === 4)
    return (
      '<div class="filters">' +
      [
        ["FR", "法国", "France"],
        ["IT", "意大利", "Italy"],
        ["UK", "英国", "UK"],
        ["Search", "搜索", "Search"],
        ["PMax", "效果最大化", "P-Max"],
      ]
        .map(([v, z, e]) => '<button data-filter="' + v + '">' + tr(z, e) + "</button>")
        .join("") +
      '</div><iframe loading="lazy" id="ad"></iframe>'
    );
  return gallery(i, i === 3 ? 3 : 1);
}
// Covers echo the actual project inputs and outputs, without fabricated performance figures.
function cover(i) {
  if (i === 0 && study === "h") return '<img class="report-shot" alt="">';
  if (i === featured)
    return `<div class="finder-cover"><div class="if-logo" role="img" aria-label="InternFinder"></div><div class="if-screen"><img class="if-shot" alt=""><span aria-hidden="true">▶</span></div></div>`;

  const label = (z, e) => '<span class="art-label">' + tr(z, e) + "</span>";
  if (i === 1)
    return `<div class="sheets" aria-hidden="true"><div class="dossier">${Art.plane}<b>784</b>${label("案例与方案　/　26 个行业", "Documents　/　26 industries")}</div><div class="slip">${tr("如何回应客户的顾虑？", "How do I handle objections?")} ↗</div></div>`;
  if (i === 2)
    return `<div class="verba-art" aria-hidden="true"><div>${Art.times(12, (j) => '<i style="--r:' + j + '"></i>')}</div><b>verba<span>.</span></b>${label("检索飞书案例，生成实施方案", "From Feishu cases to a rollout plan")}</div>`;
  if (i === 4 && study === "h") return '<img class="dashboard-shot" alt="" src="dashboard-' + lang + '.jpg">';
  if (i === 4)
    return `<div class="data-art">${Art.svg("0 0 500 230", Art.times(20, (j) => Art.path("M" + (12 + j * 25) + " 215v-" + (20 + j * 5 + 18 * Math.sin(j * 1.2)), 'stroke-width="13" opacity=".22"')) + Art.path("M0 154L35 146L58 162L96 123L112 135L167 84L223 118L261 107L313 50L367 84L390 67L421 78L488 14", 'stroke-width="4"') + '<circle cx="488" cy="14" r="8" fill="currentColor"/>')}${label("三国市场　/　六项指标", "3 markets　/　6 metrics")}</div>`;
  const url = [
    report + "slide-01.jpg",
    "",
    "",
    "works/legal/wiki-zh.png",
    "",
    "works/rd-project-dashboard-lark-base.png",
    "works/tableau-supplier.png",
  ][i];
  return '<img class="paper p' + i + '" alt="" src="' + url + '">';
}
function project([title, description, meta], i) {
  const num = '<span class="number">' + pad(position(i) + 1) + "</span>";
  const heading = "<h3>" + tr(...title) + "</h3>";
  const copy =
    "<small>" +
    tr(...meta) +
    "</small><p>" +
    tr(...description) +
    "</p>" +
    (i < 2
      ? "<details><summary>" +
        tr("我的工作", "My contribution") +
        "</summary><p>" +
        (i
          ? tr(
              "我把关键词和语义检索结合起来，用 1,009 条样本微调 Gemma 4 E2B。回答附飞书原文链接。",
              "I combined keyword and semantic search, then fine-tuned Gemma 4 E2B on 1,009 examples. Replies link to Feishu sources.",
            )
          : tr(
              "我定义数据规则和幻灯片模板，与开发者在一个月内完成两版原型测试。",
              "I defined the data rules and slide templates, then tested two prototypes with a developer in one month.",
            )) +
        "</p></details>"
      : "");
  const media = '<div class="media">' + content(i) + "</div>";
  const website =
    i === featured
      ? '<a class="if-site" target="_blank" rel="noopener">' +
        tr("访问产品官网", "Visit product site") +
        " ↗</a>"
      : "";
  const inside = '<div class="copy">' + num + heading + copy + website + "</div>" + media;
  let inner = inside;
  if (variant === "c")
    inner =
      '<button class="fold" aria-expanded="' +
      (i === featured) +
      '">' +
      num +
      '<span class="fold-title">' +
      tr(...title) +
      '</span><strong></strong></button><div class="inside">' +
      copy +
      website +
      media +
      "</div>";
  if (variant === "a")
    inner = `<div class="case-nav"><a href="#work" class="return">← ${tr("返回作品", "All work")}</a><span class="number">${pad(position(i) + 1)} / ${pad(order.length)}</span></div>${inner}
 <div class="case-nav after"><a href="#work" class="return">← ${tr("返回作品", "All work")}</a><a href="#p${nextId(i)}">${tr(...projects[nextId(i)][0])} →</a></div>`;
  if (variant === "b")
    inner +=
      '<a class="next" href="#' +
      (position(i) === order.length - 1 ? "contact" : "p" + nextId(i)) +
      '">' +
      (position(i) === order.length - 1 ? contact : tr(...projects[nextId(i)][0])) +
      " ↓</a>";
  return '<article id="p' + i + '">' + inner + "</article>";
}
const tabs =
  variant === "d"
    ? '<div class="tabs">' +
      order.map((i) => '<button data-tab="' + i + '">' + tr(...projects[i][0]) + "</button>").join("") +
      "</div>"
    : "";
const covers = projects.map(
  ([title, desc, meta], i) =>
    `<a class="tile t${i}" href="#p${i}"><div class="cover">${cover(i)}</div><div class="tileTitle">${tr(...title)}<span>↗</span></div><small>${tr(...meta)}</small></a>`,
);
const galleryWall =
  variant === "a"
    ? `<div class="wall"><div>${order
        .filter((_, j) => j % 2 === 0)
        .map((i) => covers[i])
        .join("")}</div><div>${order
        .filter((_, j) => j % 2 === 1)
        .map((i) => covers[i])
        .join("")}</div></div>`
    : "";
const index =
  variant === "c"
    ? `<div class="catalog">${order.map((i) => `<a href="#p${i}" data-peek="${i}"><span class="number">${pad(position(i) + 1)}</span>${tr(...projects[i][0])}<b>↗</b></a>`).join("")}</div><div class="proof"><div class="blueprint"><div class="proofHead"><span>${tr("作品预览", "Project preview")}</span><span id="folio"></span></div><div class="samples">${order.map((i) => `<a class="preview t${i}" href="#p${i}" hidden><div class="cover">${i === 0 ? '<img class="backPage" alt="" src="' + report + 'slide-02.jpg">' : ""}${cover(i)}</div></a>`).join("")}</div><div class="proofFoot"><b></b><span>↗</span></div></div></div>`
    : "";
const footer = `<footer id="contact"><div>${portrait}<small>${city}　/　${study ? tr("AI PM / 解决方案 / FDE", "AI PM / Solutions / FDE") : tr("求职方向 · 解决方案架构师与前线部署工程师", "Open to solutions architect and forward deployed engineer roles")}</small></div><h2>${tr("聊聊下一个项目。", "Let’s talk about your next project.")}</h2><div class="channels"><a href="mailto:justinli@stern.nyu.edu">justinli@stern.nyu.edu ↗</a><a id="phone"></a><a href="#top">${tr("回到顶部", "Back to top")} ↑</a></div></footer>`;
document.body.innerHTML = `<header><a class="brand" href="#top" aria-label="Justin Li">${study === "h" ? "Justin Li" : variant === "d" ? portrait : Art.mark}</a><nav><a href="#work">${work}</a><a href="#contact">${contact}</a><button id="lang"></button></nav></header>
<main id="top"><section class="hero">${hero[variant]}${index}</section>
<section id="work"><div class="workHead"><h2>${work}<sup>${pad(order.length)}</sup></h2>${variant === "a" ? '<a id="switch" href="#p7">' + tr("逐项阅读", "Read in order") + " ↓</a>" : ""}</div>
${galleryWall}${tabs}<div class="entries">${order.map((i) => project(projects[i], i)).join("")}</div></section></main>${footer}
<dialog><div><b></b><button class="close">×</button></div><section></section></dialog>`;
if (study) {
  const nav = document.querySelector("nav");
  if (study !== "h") nav.insertAdjacentHTML("afterbegin", '<a class="flag" href="#p7">InternFinder ↗</a>');
  const wall = $(".wall");
  const tiles = order.map((id) => wall.querySelector(".t" + id));
  wall.replaceChildren(...tiles);
  if (study !== "h") {
    const first = tiles[0];
    first
      .querySelector(".tileTitle")
      .insertAdjacentHTML(
        "beforebegin",
        '<div class="feature-kicker">01 / 08　 ' + tr("重点项目", "Featured project") + "</div>",
      );
    first
      .querySelector("small")
      .insertAdjacentHTML(
        "afterend",
        "<p>" + tr(...projects[7][1]) + "</p><strong>" + tr("观看演示", "Watch demo") + "　↗</strong>",
      );
    first.querySelector(".if-screen").innerHTML =
      '<img class="if-shot" alt=""><span aria-hidden="true">▶</span>';
  }
  const ids = [7, 0, 1];
  const captions = [
    [
      ["简历", "Résumé"],
      ["岗位匹配", "Matching"],
      ["浏览器填表", "Form filling"],
      ["人工确认", "Review"],
    ],
    [
      ["投放数据", "Campaign data"],
      ["数据规则", "Rules"],
      ["幻灯片模板", "Templates"],
      ["周报", "Report"],
    ],
    [
      ["客户需求", "Brief"],
      ["混合检索", "Hybrid search"],
      ["模型生成", "Generation"],
      ["原文核对", "Source check"],
    ],
  ];
  if (study === "h") {
    ids.push(2);
    captions.push([
      ["客户需求", "Client brief"],
      ["飞书案例检索", "Feishu case retrieval"],
      ["实施方案", "Implementation plan"],
      ["三页演示预览", "Three-slide preview"],
    ]);
  }
  ids.forEach((id, j) => {
    const row = $("#p" + id + " .copy");
    row.insertAdjacentHTML(
      "beforeend",
      '<ol class="workflow">' + captions[j].map((item) => "<li>" + tr(...item) + "</li>").join("") + "</ol>",
    );
  });
  if (study === "f") {
    const filters = [
      ["全部", "All", order],
      ["智能体与自动化", "Agents & automation", [7, 0, 1, 2]],
      ["数据与协作", "Data & operations", [3, 4, 5, 6]],
    ];
    $(".workHead").insertAdjacentHTML(
      "afterend",
      '<div class="segments">' +
        filters.map(([z, e], i) => `<button aria-pressed="${i === 0}">${tr(z, e)}</button>`).join("") +
        "</div>",
    );
    all(".segments button").forEach(
      (el, n) =>
        (el.onclick = () => {
          all(".segments button").forEach((btn, i) => btn.setAttribute("aria-pressed", i === n));
          order.forEach((id, i) => (tiles[i].hidden = !filters[n][2].includes(id)));
        }),
    );
  }
  if (study === "g") {
    tiles.forEach((tile, i) => {
      if (!i) return;
      tile.insertAdjacentHTML("beforeend", "<p>" + tr(...projects[order[i]][1]) + "</p>");
      tile.insertAdjacentHTML("afterbegin", '<span class="plate-number">' + pad(i + 1) + "</span>");
    });
  }
  if (study === "h") initRiver();
  else activateSignals();
}
all(".demo").forEach(
  (el, j) => (el.querySelector(".symbol").outerHTML = '<div class="cover">' + cover(j + 1) + "</div>"),
);
function timeNow() {
  all("time").forEach(
    (el) =>
      (el.textContent = new Date().toLocaleTimeString("en-GB", {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
      })),
  );
}
if ($("time")) {
  timeNow();
  setInterval(timeNow, 15000);
}
let frame = 0;
function film(i) {
  frame = i;
  const image = $(".filmview img");
  image.src = shots[i];
  image.alt = text(chapters[i]);
  image.classList.toggle("slide", i > 0);
  $(".caption").innerHTML = tr(...chapters[i]);
  $(".frameno").textContent = pad(i + 1) + " / 04";
  all("[data-shot]").forEach((b, j) => b.setAttribute("aria-pressed", i === j));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 });
}
all("[data-shot]").forEach((b, i) => (b.onclick = () => film(i)));
function peek(i) {
  all(".preview").forEach((a, j) => {
    a.hidden = i !== j;
    a.ariaLabel = text(projects[order[j]][0]);
  });
  all("[data-peek]").forEach((el, j) => el.classList.toggle("chosen", i === j));
  $("#folio").textContent = pad(i + 1) + " / " + pad(order.length);
  $(".proofFoot b").innerHTML = tr(...projects[order[i]][0]);
}
if (variant === "c") {
  peek(0);
  all("[data-peek]").forEach((el, i) => {
    el.onfocus = () => peek(i);
    el.onpointerenter = () => {
      if (matchMedia("(min-width: 701px) and (hover: hover)").matches) peek(i);
    };
  });
}
function scrollHeader() {
  document.body.classList.toggle("scrolled", scrollY > 60);
}
addEventListener("scroll", scrollHeader, { passive: true });
scrollHeader();
const dialog = $("dialog"),
  stage = $("dialog section");
let selected = 0,
  country = "IT",
  channel = "Search",
  activeGallery;
function toggle(i) {
  selected = i;
  all(".fold").forEach((el, j) => el.setAttribute("aria-expanded", i === j));
  all(".tabs button").forEach((el, j) => {
    el.setAttribute("aria-pressed", i === j);
    $("#p" + order[j]).hidden = i !== j;
  });
  all("video").forEach((v) => {
    if (!v.offsetWidth) v.pause();
  });
}
let savedY;
if (variant === "a") history.scrollRestoration = "manual";
function navigate(restore = false) {
  const id = location.hash.slice(1);
  if (study && /^p[0-7]$/.test(id))
    document.title = text(projects[+id[1]][0]) + " · " + text(["李泽霆", "Justin Li"]);
  else if (study)
    document.title = text(["李泽霆 · AI PM / 解决方案 / FDE", "Justin Li · AI PM / Solutions / FDE"]);
  if (/^p[0-7]$/.test(id)) toggle(position(Number(id[1])));
  if (variant === "a") {
    const detail = /^p[0-7]$/.test(id);
    document.body.classList.toggle("reading", detail);
    all("article").forEach((item) => (item.hidden = item.id !== id));
    all("video").forEach((v) => {
      if (!v.offsetWidth) v.pause();
    });
    if (restore && !detail && Number.isFinite(savedY)) {
      scrollTo({ top: savedY, behavior: "instant" });
      savedY = undefined;
      return;
    }
    if (detail) {
      scrollTo({ top: 0, behavior: "instant" });
      const title = $("#" + id + " h3");
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      return;
    }
  }
  const target = document.getElementById(id);
  if (target) target.scrollIntoView();
}
all(".fold").forEach(
  (el, i) =>
    (el.onclick = () => {
      toggle(selected === i ? -1 : i);
      el.scrollIntoView({ block: "start" });
    }),
);
all(".tabs button").forEach(
  (el, i) =>
    (el.onclick = () => {
      toggle(i);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        $("#p" + order[i]).animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 320 },
        );
      history.replaceState(null, "", "#p" + order[i]);
    }),
);
all('a[href^="#"]').forEach(
  (a) =>
    (a.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const returning = a.classList.contains("return");
      if (variant === "a" && !document.body.classList.contains("reading") && /^#p/.test(a.hash))
        savedY = scrollY;
      if (returning && Number.isFinite(savedY)) {
        history.back();
        return;
      }
      const nextCase = variant === "a" && document.body.classList.contains("reading") && /^#p/.test(a.hash);
      history[nextCase ? "replaceState" : "pushState"](null, "", a.hash);
      navigate();
    }),
);
window.onpopstate = () => {
  if (pinnedLanguage) {
    const url = new URL(location);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }
  navigate(true);
};
function slide(g, delta = 0) {
  const { id, count } = g.dataset;
  const n = ((+g.dataset.current || 0) + delta + Number(count)) % count;
  g.dataset.current = n;
  const img = g.querySelector("img");
  img.src =
    id === "0"
      ? report + "slide-" + pad(n + 1) + ".jpg"
      : id === "3"
        ? "works/legal/" + ["wiki", "base", "updates"][n] + "-" + lang + ".png"
        : "works/" + (id === "5" ? "rd-project-dashboard-lark-base" : "tableau-supplier") + ".png";
  img.alt = text(projects[id][0]) + " " + (n + 1);
  const pager = g.querySelector(".pager span");
  if (pager)
    pager.textContent =
      (id === "3"
        ? text([["知识库", "任务台账", "合规频道"][n], ["Knowledge base", "Task tracker", "Updates"][n]]) +
          "　"
        : "") +
      pad(n + 1) +
      " / " +
      pad(count);
  if (activeGallery === g) stage.querySelector("img").src = img.src;
}
function open(i, html) {
  $("dialog b").textContent = text(projects[i][0]);
  stage.innerHTML = html;
  dialog.showModal();
}
$(".close").onclick = () => dialog.close();
dialog.onclose = () => {
  stage.innerHTML = "";
  activeGallery = null;
};
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
all(".gallery").forEach((g) => {
  g.querySelectorAll("[data-dir]").forEach((b) => (b.onclick = () => slide(g, +b.dataset.dir)));
  g.querySelector(".zoom").onclick = () => {
    activeGallery = g;
    open(
      g.dataset.id,
      '<img alt="' +
        text(projects[g.dataset.id][0]) +
        '" src="' +
        g.querySelector("img").src +
        '">' +
        (g.dataset.count > 1 ? '<div class="pager"><button>←</button><button>→</button></div>' : ""),
    );
    stage.querySelectorAll("button").forEach((b, i) => {
      b.ariaLabel = i ? text(["下一张", "Next"]) : text(["上一张", "Previous"]);
      b.onclick = () => slide(g, i ? 1 : -1);
    });
  };
});
document.onkeydown = (e) => {
  if (activeGallery && ["ArrowLeft", "ArrowRight"].includes(e.key))
    slide(activeGallery, e.key === "ArrowLeft" ? -1 : 1);
};
all(".launch").forEach(
  (el, j) =>
    (el.onclick = () => {
      const source = j ? "verba/index.html?lang=" + lang : demos[1];
      const message = tr("正在打开演示…", "Opening demo…");
      open(
        j + 1,
        '<div class="loading">' +
          message +
          '</div><iframe allow="clipboard-write" title="' +
          text(projects[j + 1][0]) +
          '"></iframe>',
      );
      const frame = stage.querySelector("iframe");
      frame.onload = () => {
        if (frame.isConnected) stage.querySelector(".loading")?.remove();
      };
      if (!j) frame.className = "sales-app";
      frame.src = source;
    }),
);
function filter() {
  all("[data-filter]").forEach((b) =>
    b.setAttribute("aria-pressed", [country, channel].includes(b.dataset.filter)),
  );
  if (location.protocol !== "file:")
    $("#ad").contentWindow.postMessage({ type: "ad-demo:set-report", country, channel }, location.origin);
  else
    try {
      $("#ad").contentWindow.postMessage({ type: "ad-demo:set-report", country, channel }, "*");
    } catch {}
}
$("#ad").onload = filter;
all("[data-filter]").forEach(
  (b, i) =>
    (b.onclick = () => {
      if (i < 3) country = b.dataset.filter;
      else channel = b.dataset.filter;
      filter();
    }),
);
const demoVideo = $("#finderDemo");
const timeButtons = all(".finder-steps button");
function setChapter() {
  const active = chapterTimes.findLastIndex(([time]) => demoVideo.currentTime >= time - 0.04);
  timeButtons.forEach((b, i) => b.setAttribute("aria-current", i === active ? "true" : "false"));
}
timeButtons.forEach(
  (b) =>
    (b.onclick = () => {
      demoVideo.currentTime = Number(b.dataset.time);
      demoVideo.play().catch(() => {});
    }),
);
demoVideo.ontimeupdate = setChapter;
all("video").forEach(
  (v) =>
    (v.onplay = () =>
      all("video").forEach((other) => {
        if (v !== other) other.pause();
      })),
);
function localizeFinder() {
  const poster = "internfinder/" + lang + ".jpg";
  all(".if-shot").forEach((img) => (img.src = poster));
  $(".if-site").href = "https://getinternfinder.com/" + (lang === "en" ? "en" : "");
  demoVideo.ariaLabel = text(["InternFinder 中文产品演示", "InternFinder product demo in English"]);
  const at = demoVideo.currentTime;
  const running = !demoVideo.paused;
  demoVideo.poster = poster;
  demoVideo.src = "internfinder/" + lang + ".mp4";
  if (at > 0) demoVideo.currentTime = at;
  if (running) demoVideo.play().catch(() => {});
  setChapter();
}
function localizeReport() {
  const video = $("#reportDemo");
  const suffix = lang === "en" ? "-en" : "";
  const poster = report + "report-agent-poster" + suffix + ".jpg?v=9";
  all(".report-shot").forEach((img) => (img.src = poster));
  const at = video.currentTime;
  const running = !video.paused;
  video.ariaLabel = text(["广告周报无声演示，使用匿名样例", "Silent ad report demo using sample data"]);
  video.poster = poster;
  video.src = report + "report-agent-demo" + suffix + ".mp4?v=9";
  if (at > 0) video.currentTime = at;
  if (running) video.play().catch(() => {});
}
function localize() {
  localizeFinder();
  localizeReport();

  document.documentElement.lang = lang;
  all(".dashboard-shot").forEach((el) => (el.src = "dashboard-" + lang + ".jpg"));
  all("img.p3").forEach((el) => (el.src = "works/legal/wiki-" + lang + ".png"));
  all("[data-shot]").forEach((b, i) => (b.ariaLabel = text(chapters[i])));
  all(".preview").forEach((el, i) => (el.ariaLabel = text(projects[order[i]][0])));
  if (variant === "b") $(".filmview img").alt = text(chapters[frame]);
  document.title = study
    ? text(["李泽霆 · AI PM / 解决方案 / FDE", "Justin Li · AI PM / Solutions / FDE"])
    : text(["李泽霆 · AI 产品与解决方案", "Justin Li · AI products & solutions"]);
  all(".preview-controls button").forEach(
    (el, i) =>
      (el.ariaLabel = i ? text(["下一个项目", "Next project"]) : text(["上一个项目", "Previous project"])),
  );
  if (study && /^#p[0-7]$/.test(location.hash))
    document.title = text(projects[+location.hash[2]][0]) + " · " + text(["李泽霆", "Justin Li"]);
  $("#lang").textContent = text(["EN", "中文"]);
  $("#lang").setAttribute("aria-label", text(["Switch to English", "切换到中文"]));
  $("#phone").textContent = text(["180 1905 2377", "(646) 228-4995"]);
  $("#phone").href = "tel:" + text(["+8618019052377", "+16462284995"]);
  $("#ad").title = text(projects[4][0]);
  $("#ad").src = "works/ad-performance-demo/index.html?lang=" + lang + "&v=3";
  all(".external").forEach((a, j) => (a.href = demos[j + 1] + (j ? "?lang=" + lang : "")));
  all(".gallery").forEach((g) => slide(g));
  all("[data-dir]").forEach(
    (b) => (b.ariaLabel = b.dataset.dir === "1" ? text(["下一张", "Next"]) : text(["上一张", "Previous"])),
  );
  $(".close").ariaLabel = text(["关闭", "Close"]);
  filter();
}
$("#lang").onclick = () => {
  const anchor = all(".hero,.workHead,.tile,article,footer")
    .filter((el) => el.offsetWidth && el.getBoundingClientRect().bottom > 90)
    .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
  const y = anchor?.getBoundingClientRect().top;
  lang = lang === "zh" ? "en" : "zh";
  pinnedLanguage = true;
  window.portfolioLanguage?.remember(lang);
  localize();
  const url = new URL(location);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
  if (anchor && scrollY > 0) scrollBy({ top: anchor.getBoundingClientRect().top - y, behavior: "instant" });
};
toggle(0);
localize();
if (variant === "a" || location.hash) navigate();
if (study === "h") {
  // Open the actual assistant from the main navigation in one click.
  const shortcut = $("#jump .aiLink");
  shortcut.href = demos[1];
  shortcut.onclick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    $("#p1 .launch").click();
  };
}
const videoObserver = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (!e.isIntersecting) e.target.pause();
  }),
);
all("video").forEach((v) => videoObserver.observe(v));
const observer = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("seen");
  }),
);
all("article").forEach((a) => observer.observe(a));
all(".tile").forEach((tile) => tile.style.setProperty("--id", position(+tile.hash.slice(2))));
if (variant === "c") {
  const controls = document.createElement("div");
  controls.className = "preview-controls";
  $(".proofFoot").append(controls);
  for (const dir of [-1, 1]) {
    const b = document.createElement("button");
    b.innerHTML = dir < 0 ? "←" : "→";
    b.ariaLabel = dir < 0 ? text(["上一个项目", "Previous project"]) : text(["下一个项目", "Next project"]);
    b.onclick = () => peek((position(+$(".chosen").dataset.peek) + dir + projects.length) % projects.length);
    controls.append(b);
  }
}
