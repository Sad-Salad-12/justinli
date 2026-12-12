// One order for the film, featured projects, and detail navigation.
const reelIds = [1, 7, 4, 0, 2];
function reelLabels() {
  return [
    tr("飞书销售助手", "Feishu Sales"),
    "InternFinder",
    tr("广告投放看板", "Ad dashboard"),
    tr("广告周报", "Ad reports"),
    "Verba",
  ];
}
function lineIcon(shape) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+shape+'</svg>';
}

// A small ink portrait. The glasses and eyes move separately from the hair.
function portraitSketch() {
  return `<svg class="sketch" aria-hidden="true" viewBox="0 0 118 112" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <g class="marks" stroke="var(--blue)" stroke-width="3.6">
      <path d="M89 17q2-7 1-12m8 19 10-11m-5 20 11-3"/>
    </g>
    <g stroke="currentColor" stroke-width="2.6">
    <path fill="currentColor" d="M45 13C25 8 13 27 10 44Q8 51 3 52q3 4 7 4-1 7-5 11l8-1q0 10-6 14 9 3 14-2-3 7-6 9 10 3 15-2l-3 6q12 5 25-1l17 3 11-4 7 1-1-5 9 1-5-9 10 3-5-14 7 3-5-14Q96 30 74 19 59 8 45 13Z"/>
    <path d="M28 19Q12 25 10 36m47-21Q53 7 62 4M53 14Q43 4 35 8m51 20q10 7 12 16" stroke-width="2.1"/>
    <path fill="var(--stock)" d="M22 59Q17 50 12 58c-4 6 2 15 10 15 4 21 21 28 35 27 16-1 27-11 29-26 8-2 10-13 5-15q-3-1-5 3l-5-16-30-19-23 14Z"/>
    <path fill="currentColor" d="M51 23c-3 15-21 18-25 33l-2 10-4-8-1-19 23-19 18 1 23 13 5 22C76 51 61 39 55 29q3 11 13 19-15-6-17-19-4 13-16 17 9-7 11-15Z" stroke-width="1.7"/>
    <path d="M16 61q3 0 4 5m32-4-3 8 5 1M42 80q11 9 23-1" stroke-width="2.55"/>
    <path d="M33 51q4-3 9-1m19-1q5-2 10 1" stroke-width="2.3"/>
    <g class="wink" fill="currentColor" stroke="none">
      <ellipse cx="39" cy="62" rx="2.5" ry="4.1"/><ellipse cx="66.5" cy="61.6" rx="2.5" ry="4.1"/>
    </g>
    <g stroke-width="2.25">
      <path d="M25 56q9-5 23-1c4 1 2 16-5 18-10 3-19-1-18-17Zm31-1q11-5 23-1c3 2 2 15-5 18-10 4-19-1-18-17ZM50 59q3-2 6 0M24 58l-6-2m62 1 7-2"/>
    </g>
    <path stroke="var(--stock)" stroke-width="1.8" d="M35 20Q24 24 20 34m9-4-4 6m39-16q9 4 13 10"/>
    </g>
  </svg>`;
}
function riverHero() {
  const arrow = lineIcon('<path d="M5 19 19 5M6 5h13v13"/>');
  return `<div class="cinema">
  <div class="identity">
    <h1>${nameTag}${portraitSketch()}</h1>
    <div class="profession"><b>AI PM<svg viewBox="0 0 110 12" aria-hidden="true" fill="none" stroke="var(--blue)" stroke-linecap="round"><path stroke-width="4" d="M3 9Q46 1 107 5"/><path stroke-width="2" d="M19 10Q56 5 93 8"/></svg></b><span>/</span>${tr("解决方案","Solutions")}<span>/</span>FDE</div>
    <div class="explore"><a href="#p1">${tr("飞书销售助手","Feishu Sales")} ${arrow}</a><a href="#work">${work} ${lineIcon('<path d="M12 3v17m-7-7 7 7 7-7"/>')}</a></div>
  </div>
  <div class="screening">
    <button id="watch">
      <video id="montage" muted playsinline loop preload="metadata" aria-hidden="true"></video>
      <span class="sr">${tr("放大作品混剪","Expand project reel")}</span>
    </button>
    <button id="motion"><svg class="pauseBars" viewBox="0 0 20 20"><path d="M5 3h3v14H5zM12 3h3v14h-3z"/></svg><svg class="playMark" viewBox="0 0 20 20"><path d="M5 2 18 10 5 18Z"/></svg></button>
    <div class="caseBase" aria-hidden="true"></div>
  </div>
  <div class="experienceLine">
    <span>${tr("曾实习于","Internships at")}</span>
    <img src="${byteLogo}" alt="ByteDance" width="146" height="38">
    <img src="brands/bluefocus.png" alt="BlueFocus" width="131" height="26">
    <img src="brands/dentsu.png" alt="dentsu" width="304" height="64">
  </div>
  </div>`;
}
function initRiver() {
  $("nav").innerHTML =
    `<div id="jump"><a href="#work">${work}</a><a href="#p1" class="aiLink">${tr("飞书销售助手", "Feishu Sales Assistant")}</a><a href="#about">${tr("关于我", "About")}</a></div>
    <div class="langSwitch"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="4" ry="8.5"/><path d="M2 10h16"/></svg><button id="lang"></button></div>
    <a class="contactLink" href="#contact">${contact} ↗</a>
    <button id="menu" aria-expanded="false" aria-controls="jump"><span class="sr">${tr("导航菜单", "Menu")}</span></button>`;
  function menu(open) {
    $("header").classList.toggle("expanded", open);
    $("#menu").setAttribute("aria-expanded", open);
  }
  $("#menu").onclick = () => menu(!$("header").classList.contains("expanded"));
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#menu")) menu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") menu(false);
  });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const movie = $("#montage"),
    play = $("#motion");
  document.body.insertAdjacentHTML(
    "beforeend",
    `<dialog id="reel" aria-labelledby="reelName"><div><span id="reelName">Justin Li　/　${tr("作品混剪", "Project reel")}</span><button>${tr("关闭", "Close")}　×</button></div><video playsinline muted controls loop preload="none"></video></dialog>`,
  );
  const reel = $("#reel"),
    full = $("#reel video");
  let paused = reduced.matches,
    visible = false;
  function sync() {
    if (
      paused ||
      !visible ||
      document.hidden ||
      reel.open ||
      document.body.classList.contains("reading") ||
      document.querySelector("dialog:not(#reel)[open]")
    )
      movie.pause();
    else movie.play().catch(update);
  }
  function update() {
    play.ariaLabel = movie.paused ? text(["播放混剪", "Play reel"]) : text(["暂停混剪", "Pause reel"]);
    play.classList.toggle("stopped", movie.paused);
  }
  movie.addEventListener("play", update);
  movie.addEventListener("pause", update);
  movie.muted = true;
  function source() {
    const time = movie.currentTime;
    movie.poster = "loop-" + lang + ".jpg?v=9";
    movie.src = "panel-" + lang + ".mp4?v=9";
    if (time > 0) movie.currentTime = time;
    update();
    sync();
  }
  source();
  new MutationObserver(() => {
    if (!movie.src.includes("panel-" + lang + ".mp4")) source();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(movie);
  new MutationObserver(sync).observe($("dialog"), { attributes: true, attributeFilter: ["open"] });
  play.onclick = () => {
    paused = !movie.paused;
    sync();
  };
  $("#watch").onclick = () => {
    movie.pause();
    full.src = "reel-" + lang + ".mp4?v=9";
    full.muted = true;
    full.currentTime = movie.currentTime;
    reel.showModal();
    full.play().catch(() => {});
  };
  $("#reel button").onclick = () => reel.close();
  reel.onclick = (e) => {
    if (e.target === reel) reel.close();
  };
  reel.onclose = () => {
    full.pause();
    if (full.readyState >= 1) movie.currentTime = full.currentTime;
    full.removeAttribute("src");
    full.load();
    sync();
  };
  const wall = $(".wall");
  const ids = reelIds;
  const labels = reelLabels();
  const summaries = ids.map((id) => projects[id][1]);
  summaries[ids.indexOf(7)] = [
    "上传一份简历，挑选感兴趣的岗位。智能体逐个打开申请页、填写表单，遇到缺失信息时停下来请你确认。",
    "Choose roles from a résumé match. The agent opens each application, fills it in and pauses when it needs your input.",
  ];
  $(".workHead").innerHTML =
    `<h2>${work}</h2><div class="choices">${labels.map((label, i) => `<button aria-controls="pick${i}" aria-pressed="${!i}">${label}</button>`).join("")}</div>`;
  wall.insertAdjacentHTML(
    "beforebegin",
    '<div class="exhibit"></div><h2 class="moreWork">' + tr("数据与协作", "Data & collaboration") + "</h2>",
  );
  const cards = ids.map((id, i) => {
    const tile = $(".wall .t" + id);
    const image = tile.querySelector(".cover");
    tile.id = "pick" + i;
    tile.hidden = !!i;
    tile.innerHTML = `<div class="synopsis"><small>${tr(...projects[id][2])}</small><h3>${tr(...projects[id][0])}</h3><p>${tr(...summaries[i])}</p><strong>${id === 4 ? tr("打开看板", "Open dashboard") : [7, 0].includes(id) ? tr("查看演示", "View demo") : tr("进入体验", "Explore project")}　↗</strong></div>`;
    tile.append(image);
    $(".exhibit").append(tile);
    return tile;
  });
  const buttons = all(".choices button");
  function show(n) {
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", n === i));
    cards.forEach((c, i) => (c.hidden = i !== n));
    if (!reduced.matches)
      cards[n].animate(
        [
          { opacity: 0.3, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 320 },
      );
  }
  buttons.forEach((b, i) => {
    b.onclick = () => show(i);
    b.onkeydown = (e) => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const n = (i + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
      buttons[n].focus();
      show(n);
    };
  });
  $("footer > div").outerHTML =
    `<section id="about">${portrait}<div><h2>${nameTag}</h2><small>${city}　·　AI PM / ${tr("解决方案", "Solutions")} / FDE</small></div></section>`;
  $("footer > h2").remove();
}
