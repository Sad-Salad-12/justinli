// Original flat ink drawings for Justin's portfolio. All geometry uses a fixed seed.
const Art = (() => {
  const svg = (view, inner, cls = "") =>
    `<svg class="${cls}" viewBox="${view}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const path = (d, attr = "") => `<path d="${d}" ${attr}/>`;
  const line = (x, y, u, v) => path("M" + x + " " + y + "L" + u + " " + v);
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  let seed = 436;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const mark = svg(
    "0 0 78 54",
    '<g stroke-width="5.3">' +
      path(
        "M9 15Q26 4 45 5C37 9 34 24 25 39C14 58 -4 48 6 37Q12 30 33 28M66 7C55 21 24 39 34 43Q38 45 71 33M61 21l-6 9M69 12l2-2",
      ) +
      "</g>",
    "monogram",
  );
  const underline = svg(
    "0 0 268 22",
    path("M3 16Q105 -1 262 7Q138 5 66 19", 'stroke-width="3.5"'),
    "underline",
  );
  const plane = svg(
    "0 0 152 115",
    path("M4 36L146 4L85 109L58 68L34 92L36 58Z", 'fill="#fff" stroke-width="3"') +
      path("M36 58L146 4L58 68L34 92Z", 'fill="currentColor"') +
      path("M58 68L146 4M34 92L71 85", 'stroke-width="3"'),
    "plane",
  );
  function city(right) {
    const body = [];
    const ink = (d, w = 1.4) => body.push(path(d, 'stroke-width="' + w + '"'));
    const paper = (d, w = 1.6) => body.push(path(d, 'fill="#fff" stroke-width="' + w + '"'));
    function tower(x, y, w, style = 0) {
      const bottom = 322;
      const top = style === 1 ? "l4 -12h" + (w - 8) + "l4 12" : style === 2 ? "v-7h" + w + "v7" : "h" + w;
      paper("M" + x + " 322V" + y + top + "V322Z");
      if (style === 1) ink(`M${x + 4} ${y - 12}h${w - 8}M${x + 6} ${y - 13}v-10`);
      const h = rand() < 0.5 ? 10 : 8;
      if (style === 2) {
        for (let i = 5; i < w - 2; i += 5) ink(`M${x + i} ${y + 2}v${318 - y}`, 0.88);
      } else {
        for (let j = y + 6; j < bottom - 4; j += h) {
          if (j % 4 === 0) ink(`M${x + 2} ${j - 2}h${w - 4}`, 0.6);
          for (let i = 4; i < w - 2; i += 5)
            if (rand() > 0.18) ink(`M${x + i} ${j}v${h - 5}`, rand() > 0.55 ? 1.65 : 0.8);
        }
      }
      ink(`M${x + w - 3} ${y + 2}V320`, 1.8);
    }
    for (let i = 0; i < 17; i++)
      tower(i * 28, Math.round(165 + rand() * 70 + i * 4), Math.round(24 + 18 * rand()), i % 3);
    if (!right) {
      // The Shanghai Tower, Jin Mao and the World Financial Center
      paper("M42 305Q69 127 57 44Q84 36 94 51Q117 158 115 312Z");
      ink("M59 51Q80 39 95 56M62 54Q111 110 65 291M93 54Q66 143 111 291");
      for (let i = 0; i < 26; i++)
        ink(`M${61 - i * 0.52} ${62 + i * 8}q${17 + i * 0.5} -6 ${35 + i * 1.25} 0`, 0.72);
      paper("M130 272L141 94H178L183 274Z M148 101H172L168 122H151Z");
      ink("M143 124L178 260M175 124L139 260M151 127L149 260");
      tower(105, 161, 33, 2);
      for (let j = 0; j < 6; j++) paper(`M${105 + 2 * j} ${162 - 6 * j}v-7h${33 - 4 * j}v7Z`, 1);
      ink("M121 125V103");
      // Pearl tower
      paper("M208 289L235 216L238 105H244L250 215L275 289H267L242 224L217 289Z");
      ink("M241 100V17M238 92V55H244V92M240 20V50M239 134L249 205M246 132L236 205", 2);
      for (const [y, r] of [
        [83, 6],
        [121, 16],
        [217, 25],
        [264, 10],
      ]) {
        body.push(`<circle cx="241" cy="${y}" r="${r}" fill="white" stroke-width="1.8"/>`);
        for (let i = -1; i <= 1; i++) ink(`M${241 - r * 0.9} ${y + i * r * 0.38}h${r * 1.8}`, 1.4);
        ink(`M241 ${y - r}q${-r * 1.5} ${r} 0 ${2 * r}M241 ${y - r}q${r * 1.5} ${r} 0 ${2 * r}`, 1);
      }
      tower(302, 192, 26, 2);
      tower(337, 215, 38);
    } else {
      // Midtown silhouettes
      tower(32, 105, 36, 2);
      tower(86, 164, 48);
      tower(161, 137, 46, 2);
      paper("M154 265V139H162V106H169V84H178V64H190V84H199V106H205V139H213V268Z");
      for (let i = 0; i < 10; i++) ink(`M${162 + i * 5} 144V262`, 1.65);
      ink(
        "M184 64V8M181 61V40H187V61M169 101H198M163 109H205M157 138H212M174 89V99M193 89V99M181 87V99M187 87V99",
        2,
      );
      for (let i = 0; i < 6; i++) ink(`M${169 + i * 6} 111V134`, 1.5);
      tower(261, 181, 34, 1);
      tower(311, 149, 22, 2);
    }
    let x = -4;
    while (x < 425) {
      let w = 18 + Math.floor(24 * rand());
      tower(x, Math.round(237 + x * 0.1 + rand() * 34), w, rand() > 0.5 ? 0 : 1);
      x += w;
    }
    if (right) {
      // Brooklyn Bridge suspension lines
      paper("M-5 255L515 318L501 324L-5 271Z");
      for (let i = 0; i < 55; i++) ink(`M${i * 9} ${256 + i * 1.1}l4 10l5 -9`, 0.92);
      for (let i = 0; i < 2; i++)
        ink(`M-8 ${198 + i * 12}Q125 ${312 + i * 3} 244 ${161 + i * 8}Q298 ${295 + i * 5} 521 316`, 2);
      for (let i = 0; i < 21; i++) {
        let t = i / 21;
        ink(`M${-8 + 266 * t - 14 * t * t} ${198 + 228 * t - 265 * t * t}V${255 + 31 * t}`, 1);
      }
      for (let i = 0; i < 32; i++) {
        let t = i / 32;
        ink(`M${244 + 108 * t + 169 * t * t} ${161 + 268 * t - 113 * t * t}V${285 + 31 * t}`, 1);
      }
      paper(
        "M220 322V178H215V165H222V152H241V157H264V151H282V164H288V178H282V322H269V211Q269 198 263 191Q254 200 254 212V322H245V211Q245 198 237 191Q229 198 229 212V322Z",
      );
      ink("M216 170H286M220 178H282M223 183H278M225 192V318M278 192V317M249 198V317M216 307H284", 2);
      for (let j = 0; j < 17; j++)
        ink(`M221 ${193 + j * 7}h7M246 ${193 + j * 7}h7M271 ${193 + j * 7}h10`, 0.72);
    }
    // river strokes, clouds, gulls
    ink("M0 323H525M0 326H394", 2.2);
    for (let i = 0; i < 110; i++) {
      let x = rand() * 506;
      ink(`M${x} ${329 + rand() * 33}h${rand() * 42 + 3}`, rand() * 1.4 + 0.4);
    }
    ink(
      "M294 154h89m-80 -6q2 -9 13 -8q5 -23 24 -12q7 5 7 13q18 -8 23 7M384 149h13M23 81h-32M100 73h34M392 203h61m-47 -4q2 -8 12 -7q6 -16 17 0q12 -2 11 6",
      1.25,
    );
    ink("M301 82q11 -3 15 4q1 -9 10 -11M350 67q7 -2 10 3q1 -7 8 -9M379 99q6 -3 11 3q1 -8 7 -9", 1.8);
    return svg(
      "0 0 560 370",
      "<g " + (right ? 'transform="translate(560 0) scale(-1 1)"' : "") + ">" + body.join("") + "</g>",
      right ? "ny" : "sh",
    );
  }
  const skyline = () =>
    city(false) +
    city(true) +
    svg(
      "0 0 600 165",
      path(
        "M6 96C100 36 206 174 292 95S231 21 278 99S484 107 570 30",
        'stroke-width="1.7" stroke-dasharray="6 8"',
      ),
      "trail",
    ) +
    plane;
  function hills() {
    const defs =
      '<defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/></filter></defs>';
    let layers = "";
    ["#d0e0fe", "#a5c5ff", "#75a3fc", "#477ef7", "#2260fa", "#1248d5", "#0a34a4", "#0a267a"].forEach(
      (color, n) => {
        let y = 0,
          d = "M-5 880";
        for (let i = 0; i <= 1610; i += 2) {
          y = 0.965 * y + 5 * (rand() - 0.5);
          const h =
            357 +
            n * 48 +
            65 * Math.sin(i * 0.004 + n * 1.7) +
            34 * Math.sin(i * 0.009 + n * 1.8) +
            12 * Math.sin(i * 0.017 + n * 2) +
            y -
            (n < 4 ? 0 : 64) * Math.cos(i * 0.004);
          d += "L" + i + " " + Math.round(h);
        }
        layers += path(d + "V880Z", 'fill="' + color + '" stroke="none"');
      },
    );
    return svg(
      "0 0 1600 850",
      defs +
        '<circle cx="1170" cy="305" r="94" fill="white" opacity=".9" stroke="none"/>' +
        layers +
        '<rect width="100%" height="100%" filter="url(#grain)" opacity=".22"/>' +
        path(
          "M353 321q12 -5 19 5q4 -11 15 -12M295 295q7 -2 10 3q1 -5 9 -8M409 277q11 0 14 6q4 -9 11 -10",
          'stroke-width="2"',
        ),
      "mountains",
    ).replace("<svg ", '<svg preserveAspectRatio="none" ');
  }
  return { mark, underline, plane, skyline, hills, svg, path, times };
})();
