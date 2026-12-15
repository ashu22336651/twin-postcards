// Original procedural postcard scenes. The right-hand panel flips a named set of details.
const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;");

function defs(p, stops) {
  const gradient = stops.map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`).join("");
  return `<defs>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">${gradient}</linearGradient>
    <radialGradient id="${p}-glow"><stop offset="0" stop-color="#fff8d6" stop-opacity=".95"/><stop offset="1" stop-color="#fff8d6" stop-opacity="0"/></radialGradient>
    <pattern id="${p}-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="#ffffff" opacity=".22"/></pattern>
  </defs>`;
}

function cloud(x, y, scale = 1, fill = "#ffffff", opacity = .88) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="${fill}" opacity="${opacity}">
    <ellipse cx="0" cy="0" rx="54" ry="24"/><ellipse cx="-38" cy="8" rx="38" ry="18"/>
    <ellipse cx="40" cy="8" rx="42" ry="19"/><rect x="-58" y="0" width="118" height="22" rx="11"/>
  </g>`;
}

function gull(x, y, scale = 1, stroke = "#31556b") {
  return `<path d="M ${x - 24 * scale} ${y} Q ${x - 8 * scale} ${y - 16 * scale} ${x} ${y} Q ${x + 10 * scale} ${y - 17 * scale} ${x + 26 * scale} ${y - 2 * scale}" fill="none" stroke="${stroke}" stroke-width="${4 * scale}" stroke-linecap="round"/>`;
}

function pine(x, y, scale = 1, trunk = "#6b4632", leaf = "#1f6f5b", snow = false) {
  const cap = snow ? `<path d="M ${x - 22 * scale} ${y - 92 * scale} L ${x} ${y - 126 * scale} L ${x + 24 * scale} ${y - 90 * scale} Q ${x} ${y - 78 * scale} ${x - 22 * scale} ${y - 92 * scale}" fill="#eef7ff"/>` : "";
  return `<g><rect x="${x - 7 * scale}" y="${y - 28 * scale}" width="${14 * scale}" height="${34 * scale}" rx="5" fill="${trunk}"/>
    <path d="M ${x - 48 * scale} ${y - 18 * scale} L ${x} ${y - 92 * scale} L ${x + 48 * scale} ${y - 18 * scale} Z" fill="${leaf}"/>
    <path d="M ${x - 38 * scale} ${y - 58 * scale} L ${x} ${y - 126 * scale} L ${x + 38 * scale} ${y - 58 * scale} Z" fill="${leaf}"/>${cap}</g>`;
}

function harbor(p, changed) {
  const band = changed("lighthouse-band") ? "#ff7a59" : "#1596a3";
  const flag = changed("harbor-flag") ? "#ffd166" : "#ef476f";
  const windowFill = changed("cottage-window") ? "#ffe29a" : "#31556b";
  return `${defs(p, [[0, "#8fd8ef"], [.52, "#ffe3b3"], [1, "#ffb59e"]])}
  <rect width="800" height="600" fill="url(#${p}-sky)"/>
  <circle cx="682" cy="92" r="92" fill="url(#${p}-glow)"/><circle cx="682" cy="92" r="42" fill="#ffd166"/>
  ${cloud(150, 92, .9)}${cloud(390, 70, .68, "#fff", .72)}${cloud(560, 148, .55, "#fff", .62)}
  ${gull(250, 132, .8)}${gull(330, 104, .62)}${changed("extra-gull") ? "" : gull(512, 112, .9)}
  <path d="M0 330 Q130 282 268 326 T560 318 T800 336 V600 H0Z" fill="#1789a5"/>
  <path d="M0 366 Q120 338 250 364 T520 358 T800 370 V600 H0Z" fill="#0f6f91" opacity=".72"/>
  ${[70, 190, 330, 610, 720].map((x, i) => `<path d="M${x} ${410 + i * 28} q28-14 56 0 q28 14 56 0" fill="none" stroke="#bdeffc" stroke-width="5" stroke-linecap="round" opacity=".65"/>`).join("")}
  <path d="M0 318 L210 318 L258 430 L0 470Z" fill="#f4c98b"/>
  <path d="M0 430 L258 430 L300 600 L0 600Z" fill="#d99a68"/>
  <g><rect x="82" y="356" width="150" height="104" rx="8" fill="#fff3df"/><path d="M64 362 L157 292 L252 362Z" fill="#c75146"/>
    <rect x="136" y="398" width="42" height="62" rx="18" fill="#31556b"/><rect x="94" y="378" width="34" height="34" rx="5" fill="${windowFill}"/>
    <rect x="190" y="378" width="34" height="34" rx="5" fill="#ffe29a"/><path d="M94 395h34M111 378v34M190 395h34M207 378v34" stroke="#fff3df" stroke-width="4"/></g>
  <g><rect x="104" y="166" width="8" height="150" fill="#6b4632"/><path d="M112 168 L174 184 L112 206Z" fill="${flag}"/><circle cx="108" cy="160" r="9" fill="#ffd166"/></g>
  ${[34, 66, 238].map((x, i) => `<g><rect x="${x}" y="${452 + i * 8}" width="48" height="38" rx="5" fill="${i % 2 ? "#b96f45" : "#d18a52"}"/><path d="M${x} ${471 + i * 8}h48M${x + 24} ${452 + i * 8}v38" stroke="#8a4f31" stroke-width="4"/></g>`).join("")}
  <g><path d="M292 430 L452 430 L416 482 L322 482Z" fill="#8a4f31"/><path d="M306 430 L438 430 L424 452 L320 452Z" fill="#ef476f"/>
    <rect x="366" y="268" width="9" height="168" fill="#6b4632"/><path d="M376 274 L376 424 L468 424Z" fill="#fff8e7"/>
    <path d="M364 292 L364 424 L292 424Z" fill="#bdeffc"/>
    ${changed("sail-emblem") ? `<path d="M410 318a28 28 0 1 0 18 48a34 34 0 1 1-18-48Z" fill="#31556b"/>` : `<path d="M412 316l10 24 26 3-19 17 6 25-23-14-22 14 6-25-19-17 26-3Z" fill="#ffb340"/>`}
    <circle cx="332" cy="406" r="17" fill="#ffd6ba"/><path d="M314 402q18-28 38 0l-8 10h-22Z" fill="#1596a3"/></g>
  <g><path d="M594 430 L706 430 L682 150 L618 150Z" fill="#fff8e7"/><path d="M608 338 L692 338 L686 258 L614 258Z" fill="${band}"/>
    <path d="M600 430 L700 430 L694 382 L606 382Z" fill="#1596a3"/><rect x="616" y="108" width="68" height="52" rx="8" fill="#31556b"/>
    <circle cx="650" cy="134" r="19" fill="#ffe29a"/><path d="M604 108 L650 72 L696 108Z" fill="#c75146"/>
    <path d="M570 462 Q650 420 742 462 L800 600 H520Z" fill="#7a6a63"/><path d="M570 462 Q650 420 742 462" fill="none" stroke="#f4c98b" stroke-width="12"/></g>
  <g transform="translate(548 492)"><path d="M-24 34 L0-38 L24 34Z" fill="${changed("buoy") ? "#ffd166" : "#ef476f"}"/><path d="M-15 4h30M-20 22h40" stroke="#fff" stroke-width="9"/><ellipse cx="0" cy="42" rx="42" ry="10" fill="#bdeffc" opacity=".7"/></g>
  ${changed("jumping-fish") ? "" : `<g transform="translate(452 518) rotate(-18)"><path d="M-42 0 Q0-34 46 0 Q0 32-42 0Z" fill="#ffb340"/><path d="M-40 0 L-68-24 L-62 0 L-68 24Z" fill="#ff7a59"/><circle cx="24" cy="-6" r="5" fill="#17324a"/></g>`}
  <path d="M398 548q22-16 44 0M486 552q22-16 44 0" fill="none" stroke="#d9f6ff" stroke-width="5" stroke-linecap="round"/>`;
}

function flower(x, y, petal, center = "#ffd166", scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-17" rx="11" ry="19" fill="${petal}" transform="rotate(${a})"/>`).join("")}<circle r="10" fill="${center}"/></g>`;
}

function conservatory(p, changed) {
  const pot = changed("flower-pot") ? "#1596a3" : "#c75146";
  const minute = changed("garden-clock") ? "M400 132 L400 104" : "M400 132 L424 146";
  return `${defs(p, [[0, "#dff6e8"], [.58, "#fff4cf"], [1, "#cdeac0"]])}
  <rect width="800" height="600" fill="url(#${p}-sky)"/>
  <path d="M70 560 V250 Q70 70 400 42 Q730 70 730 250 V560Z" fill="#eafff2" opacity=".58"/>
  ${[150, 260, 400, 540, 650].map((x) => `<path d="M${x} 560 V${x === 400 ? 46 : 112}" stroke="#7dbb9b" stroke-width="7" opacity=".55"/>`).join("")}
  <path d="M70 250 Q400 150 730 250M86 390 Q400 300 714 390" fill="none" stroke="#7dbb9b" stroke-width="7" opacity=".5"/>
  <rect y="500" width="800" height="100" fill="#8fbf7f"/><path d="M250 600 L360 500h90l110 100Z" fill="#ead9ae"/>
  ${pine(92, 500, 1.05, "#6b4632", "#2f8f5b")}${pine(704, 505, 1.15, "#6b4632", "#247a52")}
  <g><circle cx="252" cy="282" r="92" fill="#2f8f5b"/><circle cx="198" cy="316" r="62" fill="#3aa76d"/><circle cx="312" cy="318" r="66" fill="#278457"/>
    <rect x="240" y="356" width="24" height="112" fill="#6b4632"/>
    ${[[218, 244], [286, 226], [252, 306], [316, 292]].map(([x, y], i) => changed("citrus") && i === 1 ? "" : `<circle cx="${x}" cy="${y}" r="17" fill="#ff9f43"/><circle cx="${x - 5}" cy="${y - 6}" r="5" fill="#ffd6a5"/>`).join("")}</g>
  <g><rect x="552" y="300" width="128" height="18" rx="8" fill="#8a5a3b"/><rect x="574" y="318" width="16" height="150" fill="#8a5a3b"/><rect x="642" y="318" width="16" height="150" fill="#8a5a3b"/>
    ${flower(584, 272, "#ef7aa8", "#ffd166", 1.05)}${flower(624, 258, "#9b7bff", "#fff", .92)}${flower(660, 278, "#ff9f43", "#fff3b0", .85)}
    <path d="M584 292v18M624 282v28M660 296v14" stroke="#2f8f5b" stroke-width="6"/></g>
  <g><circle cx="400" cy="132" r="48" fill="#fffdf2" stroke="#31556b" stroke-width="9"/><path d="M400 132 L400 98 ${minute}" stroke="#31556b" stroke-width="7" stroke-linecap="round"/><circle cx="400" cy="132" r="7" fill="#ef476f"/>
    ${[0, 90, 180, 270].map((a) => `<circle cx="${400 + 34 * Math.sin(a * Math.PI / 180)}" cy="${132 - 34 * Math.cos(a * Math.PI / 180)}" r="4" fill="#31556b"/>`).join("")}</g>
  <g transform="translate(104 238)"><rect x="-42" y="-52" width="84" height="104" rx="14" fill="#fff8e7" stroke="#8a5a3b" stroke-width="7"/>
    <path d="M0 34 C-38 8-34-34 8-42 C34-12 28 26 0 34Z" fill="${changed("leaf-sign") ? "#ffb340" : "#2fa36b"}"/><path d="M-4 34 Q8 0 18-30" fill="none" stroke="#fff8e7" stroke-width="5"/></g>
  <g transform="translate(610 150) rotate(-12)"><ellipse cx="-28" cy="-12" rx="34" ry="20" fill="${changed("butterfly") ? "#53b7e8" : "#9b7bff"}" transform="rotate(-28)"/>
    <ellipse cx="28" cy="-12" rx="34" ry="20" fill="${changed("butterfly") ? "#8fd8ef" : "#ef7aa8"}" transform="rotate(28)"/>
    <ellipse cx="-22" cy="18" rx="26" ry="16" fill="#ffd166" transform="rotate(24)"/><ellipse cx="22" cy="18" rx="26" ry="16" fill="#ffb3c7" transform="rotate(-24)"/>
    <rect x="-6" y="-28" width="12" height="58" rx="6" fill="#31556b"/><path d="M-4-28q-18-22-30-24M4-28q18-22 30-24" fill="none" stroke="#31556b" stroke-width="4"/></g>
  <g><ellipse cx="400" cy="514" rx="128" ry="42" fill="#b9e6ef"/><ellipse cx="400" cy="502" rx="118" ry="34" fill="#dff7ff"/>
    <path d="M372 502 L388 414h24l16 88Z" fill="#d8cfc0"/><ellipse cx="400" cy="414" rx="58" ry="17" fill="#efe7d8"/>
    <path d="M400 414q-54-44-82-10M400 414q0-62 24-78M400 414q54-44 82-10" fill="none" stroke="#7fd1e8" stroke-width="7" stroke-linecap="round"/>
    ${changed("fountain-fish") ? "" : `<g transform="translate(402 492)"><path d="M-28 0Q0-18 30 0Q0 18-28 0Z" fill="#ff9f43"/><path d="M-27 0l-18-13v26Z" fill="#ef476f"/><circle cx="15" cy="-3" r="3.5" fill="#17324a"/></g>`}</g>
  <g><path d="M104 430h92l-14 92h-64Z" fill="${pot}"/><rect x="96" y="416" width="108" height="24" rx="8" fill="#8a4f31"/>
    ${flower(126, 382, "#ef476f", "#ffd166", 1.05)}${flower(164, 356, "#ffb340", "#fff", .95)}${flower(196, 390, "#9b7bff", "#ffd166", .9)}
    <path d="M126 404v24M164 382v46M196 412v18" stroke="#2f8f5b" stroke-width="6"/></g>
  ${changed("watering-can") ? `<g transform="translate(642 478)"><path d="M-42-28h76l10 62h-96Z" fill="#53b7e8"/><path d="M34-12l48-28-8 24-38 18Z" fill="#31556b"/><path d="M-42-18q-34 12-24 42" fill="none" stroke="#31556b" stroke-width="9"/></g>` : `<g transform="translate(642 478)"><path d="M-42-28h76l10 62h-96Z" fill="#ffb340"/><path d="M-42-12l-48-28 8 24 38 18Z" fill="#31556b"/><path d="M34-18q34 12 24 42" fill="none" stroke="#31556b" stroke-width="9"/></g>`}
  <g transform="translate(520 486)"><ellipse cx="0" cy="24" rx="48" ry="30" fill="#f2a65a"/><circle cx="-34" cy="-8" r="28" fill="#f6b26b"/>
    <path d="M-56-28l8-24 18 16M-18-32l18-18 6 26" fill="#f6b26b"/><circle cx="-43" cy="-10" r="4" fill="#17324a"/><circle cx="-24" cy="-10" r="4" fill="#17324a"/>
    <path d="M-38 4q6 6 12 0M42 28q42-6 34-42" fill="none" stroke="#d98236" stroke-width="10" stroke-linecap="round"/>
    <path d="M-12 8l-22-14v28Z M-12 8l24-16v30Z" fill="${changed("cat-bow") ? "#53b7e8" : "#ef476f"}"/><circle cx="-12" cy="8" r="7" fill="#ffd166"/></g>
  ${flower(300, 540, "#fff", "#ffb340", .62)}${flower(694, 548, "#ef7aa8", "#fff", .66)}${flower(64, 552, "#9b7bff", "#ffd166", .58)}`;
}

function lantern(x, y, color, pattern = false, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0-58v22" stroke="#ffd9a0" stroke-width="4"/>
    <ellipse rx="42" ry="50" fill="${color}"/><path d="M-28-38Q0-18 28-38M-40 0h80M-28 38Q0 18 28 38" fill="none" stroke="#fff3d6" stroke-width="4" opacity=".75"/>
    ${pattern ? `<circle cx="-14" cy="-12" r="7" fill="#fff3d6"/><circle cx="16" cy="12" r="7" fill="#fff3d6"/><circle cx="10" cy="-24" r="5" fill="#fff3d6"/>` : `<path d="M0-28l8 18 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2Z" fill="#fff3d6"/>`}
    <rect x="-18" y="-58" width="36" height="12" rx="4" fill="#8a4f31"/><rect x="-14" y="46" width="28" height="10" rx="4" fill="#8a4f31"/><path d="M0 56v30" stroke="#ffd166" stroke-width="5"/></g>`;
}

function nightMarket(p, changed) {
  const awningA = changed("awning") ? "#53b7e8" : "#ef476f";
  const awningB = changed("awning") ? "#fff3d6" : "#ffd166";
  return `${defs(p, [[0, "#172554"], [.55, "#3b2f63"], [1, "#6d3b63"]])}
  <rect width="800" height="600" fill="url(#${p}-sky)"/>
  ${[[80,70],[190,44],[330,76],[470,42],[610,66],[742,150],[54,190],[700,300]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7cc"/>`).join("")}
  <g transform="translate(716 84)"><circle r="38" fill="#ffe9a8"/>${changed("moon") ? `<circle cx="18" cy="-8" r="34" fill="#26315f"/>` : `<circle cx="-12" cy="-8" r="7" fill="#f5cf7a"/><circle cx="14" cy="14" r="9" fill="#f5cf7a"/>`}</g>
  <path d="M0 230 L150 150 L300 230 L450 142 L610 230 L800 150 V600 H0Z" fill="#241b3d"/>
  <path d="M0 262 L180 190 L360 262 L540 190 L800 262 V600 H0Z" fill="#33254d"/>
  ${[70, 210, 350, 500, 650].map((x, i) => `<rect x="${x}" y="${238 + (i % 2) * 28}" width="54" height="68" rx="6" fill="#ffd98a" opacity=".9"/>`).join("")}
  <path d="M0 500 Q400 452 800 500 V600 H0Z" fill="#4a2c4f"/>
  ${[90, 230, 390, 560, 710].map((x, i) => `<ellipse cx="${x}" cy="${548 + (i % 2) * 22}" rx="74" ry="14" fill="#6d4566"/>`).join("")}
  <path d="M30 82 Q400 164 770 74" fill="none" stroke="#ffd9a0" stroke-width="4"/>
  ${[110, 205, 300, 405, 505, 610].map((x, i) => `<circle cx="${x}" cy="${104 + Math.sin(i) * 10}" r="11" fill="${changed("string-light") && x === 300 ? "#53b7e8" : ["#ffd166", "#ef7aa8", "#7fe0c3"][i % 3]}"/>`).join("")}
  ${lantern(154, 142, changed("round-lantern") ? "#53b7e8" : "#ef476f", changed("round-lantern"), 1.02)}
  ${lantern(676, 330, "#ffb340", true, .78)}${lantern(76, 348, "#7fe0c3", false, .72)}
  <g><rect x="250" y="300" width="300" height="190" rx="12" fill="#7a3b4f"/>
    <path d="M228 310 L400 218 L572 310Z" fill="${awningA}"/>
    ${[-120, -72, -24, 24, 72, 120].map((dx, i) => `<path d="M${400 + dx} ${218 + Math.abs(dx) * .48} L${400 + dx + 24} ${310} L${400 + dx - 2} ${310}Z" fill="${i % 2 ? awningB : awningA}" opacity=".92"/>`).join("")}
    <rect x="282" y="340" width="236" height="104" rx="10" fill="#ffe8bd"/>
    ${[318, 374, 430, 486].map((x, i) => `<g><circle cx="${x}" cy="392" r="25" fill="${["#ef7aa8", "#ffb340", "#7fe0c3", "#9b7bff"][i]}"/><path d="M${x - 18} 392h36M${x} 374v36" stroke="#fff8e7" stroke-width="4"/></g>`).join("")}
    <rect x="262" y="444" width="276" height="24" rx="8" fill="#5d2a3d"/></g>
  <g transform="translate(650 214)"><rect x="-46" y="-66" width="92" height="132" rx="16" fill="#fff3d6" stroke="#8a4f31" stroke-width="7"/>
    ${changed("tea-sign") ? `<path d="M-24-28h48M0-28v58M-18 8q18 18 36 0" fill="none" stroke="#31556b" stroke-width="9" stroke-linecap="round"/>` : `<path d="M-28-34h56M-18-34q0 42 18 42t18-42M-24 34h48" fill="none" stroke="#c75146" stroke-width="9" stroke-linecap="round"/>`}
    <circle cx="0" cy="-82" r="8" fill="#ffd166"/></g>
  ${changed("roof-cat") ? "" : `<g transform="translate(548 112)"><ellipse cx="0" cy="18" rx="42" ry="24" fill="#1c1830"/><circle cx="-30" cy="-4" r="24" fill="#1c1830"/>
    <path d="M-48-20l5-20 16 13M-16-24l15-15 5 21" fill="#1c1830"/><circle cx="-38" cy="-6" r="4" fill="#ffd166"/><circle cx="-21" cy="-6" r="4" fill="#ffd166"/>
    <path d="M38 24q36-4 30-34" fill="none" stroke="#1c1830" stroke-width="10" stroke-linecap="round"/></g>`}
  <g><rect x="126" y="392" width="190" height="96" rx="12" fill="#5d7fa3"/><path d="M112 398 L221 326 L332 398Z" fill="#2fa36b"/>
    <g transform="translate(238 438)"><path d="M-54-8h108l-16 48h-76Z" fill="${changed("noodle-bowl") ? "#53b7e8" : "#ef476f"}"/><ellipse cx="0" cy="-10" rx="58" ry="15" fill="#fff3d6"/>
    <path d="M-34-14q12-14 24 0t24 0 24 0" fill="none" stroke="#ffb340" stroke-width="7"/><path d="M-24-34q12-18 0-34M12-34q12-18 0-34" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".8"/></g>
    <circle cx="166" cy="430" r="24" fill="#ffd6ba"/><path d="M140 424q26-34 54 0l-10 12h-34Z" fill="#ffd166"/></g>
  <g transform="translate(448 420)"><path d="M0 58 L-58-34 Q0-72 58-34Z" fill="#fff3d6"/><path d="M0 58 L-38-46M0 58V-58M0 58L38-46" stroke="#d9a05b" stroke-width="4"/>
    ${changed("paper-fan") ? `<circle cx="0" cy="-18" r="22" fill="#53b7e8"/><path d="M-18-18h36" stroke="#fff" stroke-width="5"/>` : flower(0, -18, "#ef7aa8", "#ffd166", .82)}</g>
  <g transform="translate(612 452)"><circle cx="-58" cy="58" r="38" fill="none" stroke="#d9e6f2" stroke-width="8"/><circle cx="66" cy="58" r="38" fill="none" stroke="#d9e6f2" stroke-width="8"/>
    <path d="M-58 58 L-8-8 L66 58 L8 58 L-20-24 M-8-8h58M42-28h34" fill="none" stroke="#ffb340" stroke-width="8" stroke-linecap="round"/>
    <path d="M28-24h62l-10 42H38Z" fill="#b96f45"/>
    ${changed("bicycle-basket") ? `<circle cx="48" cy="-28" r="15" fill="#9b7bff"/><circle cx="74" cy="-30" r="14" fill="#53b7e8"/>` : `<circle cx="48" cy="-28" r="15" fill="#ef476f"/><circle cx="74" cy="-30" r="14" fill="#ffb340"/><circle cx="62" cy="-46" r="13" fill="#7fe0c3"/>`}</g>
  <g><circle cx="112" cy="500" r="22" fill="#ffd6ba"/><path d="M88 522q24-22 48 0l8 58H80Z" fill="#53b7e8"/>
    <circle cx="716" cy="492" r="22" fill="#c98d64"/><path d="M692 514q24-22 48 0l8 66h-64Z" fill="#ef7aa8"/></g>`;
}

function observatory(p, changed) {
  return `${defs(p, [[0, "#101b3d"], [.58, "#27356b"], [1, "#496a8a"]])}
  <rect width="800" height="600" fill="url(#${p}-sky)"/>
  ${Array.from({ length: 54 }, (_, i) => `<circle cx="${(i * 137) % 790 + 5}" cy="${(i * 83) % 300 + 12}" r="${i % 5 === 0 ? 3 : 1.8}" fill="#ffffff" opacity="${.55 + (i % 4) * .12}"/>`).join("")}
  <path d="M-30 128 Q170 36 360 96 T830 62 L830 126 Q590 188 390 132 T-30 190Z" fill="${changed("aurora") ? "#9b7bff" : "#4be3b0"}" opacity=".34"/>
  <path d="M-20 168 Q210 82 420 138 T820 104" fill="none" stroke="${changed("aurora") ? "#ef7aa8" : "#7fe0c3"}" stroke-width="24" opacity=".28" stroke-linecap="round"/>
  ${changed("comet") ? "" : `<g transform="translate(112 104) rotate(24)"><circle r="13" fill="#fff7cc"/><path d="M-8 0 L-96-24 L-70 4 L-104 22Z" fill="#bdeffc" opacity=".78"/></g>`}
  <g transform="translate(650 118)"><circle r="42" fill="#f2a65a"/><path d="M-38-14q38 18 76 0M-42 14q42 18 84 0" fill="none" stroke="#c75146" stroke-width="8"/>
    <ellipse rx="78" ry="20" fill="none" stroke="${changed("ringed-planet") ? "#53b7e8" : "#ffd166"}" stroke-width="10" transform="rotate(-14)"/></g>
  <g stroke="#bdeffc" stroke-width="3" opacity=".9"><path d="M168 190 L218 142 L278 164 L322 108" fill="none"/>
    ${[[168,190],[218,142],[278,164],[322,108]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff7cc" stroke="none"/>`).join("")}
    ${changed("constellation") ? `<path d="M278 164 L238 224" stroke-dasharray="7 7"/><circle cx="238" cy="224" r="8" fill="#ef7aa8" stroke="none"/>` : ""}</g>
  <path d="M0 420 L190 300 L360 420 L540 292 L800 430 V600 H0Z" fill="#dcecff"/>
  <path d="M0 472 Q220 420 430 468 T800 458 V600 H0Z" fill="#f7fbff"/>
  <path d="M118 420 L190 300 L262 420 L218 420 L190 356 L160 420Z" fill="#ffffff" opacity=".75"/>
  <path d="M462 420 L540 292 L624 420 L578 420 L540 350 L502 420Z" fill="#ffffff" opacity=".7"/>
  ${pine(86, 500, 1.25, "#5d4037", "#174f43", true)}${pine(142, 470, 1.05, "#5d4037", "#1f6f5b", true)}${pine(716, 506, 1.2, "#5d4037", "#174f43", true)}
  ${changed("owl") ? "" : `<g transform="translate(142 356)"><ellipse rx="27" ry="36" fill="#8a5a3b"/><circle cx="-11" cy="-12" r="11" fill="#fff3d6"/><circle cx="11" cy="-12" r="11" fill="#fff3d6"/>
    <circle cx="-11" cy="-12" r="4" fill="#17324a"/><circle cx="11" cy="-12" r="4" fill="#17324a"/><path d="M-6 2h12l-6 9Z" fill="#ffb340"/><path d="M-22-30l-8-16M22-30l8-16" stroke="#8a5a3b" stroke-width="8" stroke-linecap="round"/></g>`}
  <g><rect x="168" y="408" width="172" height="104" rx="10" fill="#8a5a3b"/><path d="M148 416 L254 332 L362 416Z" fill="#5d4037"/>
    <path d="M148 416 L254 332 L362 416 L330 416 L254 356 L180 416Z" fill="#ffffff"/>
    <rect x="228" y="448" width="48" height="64" rx="20" fill="#31556b"/><rect x="184" y="434" width="36" height="36" rx="6" fill="#ffe29a"/><rect x="294" y="434" width="36" height="36" rx="6" fill="#ffe29a"/>
    <rect x="238" y="350" width="28" height="52" fill="#6d4c41"/>
    ${changed("chimney-smoke") ? `<path d="M252 348q-34-26-8-48q24-20 4-44" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" opacity=".82"/>` : `<circle cx="252" cy="330" r="17" fill="#fff" opacity=".85"/><circle cx="272" cy="300" r="23" fill="#fff" opacity=".72"/><circle cx="300" cy="264" r="29" fill="#fff" opacity=".55"/>`}</g>
  <g><path d="M382 512 V392 Q382 292 482 292 Q582 292 582 392 V512Z" fill="#e8eef7"/>
    <path d="M368 396 Q482 252 596 396Z" fill="#9fb6cc"/><path d="M452 300 L548 226 L578 252 L492 326Z" fill="#31556b"/>
    <rect x="438" y="430" width="88" height="82" rx="8" fill="#31556b"/><circle cx="482" cy="392" r="27" fill="${changed("dome-window") ? "#31556b" : "#ffe29a"}" stroke="#7c93aa" stroke-width="7"/>
    <path d="M382 452h200" stroke="#b9c9da" stroke-width="10"/></g>
  <g transform="translate(548 286) rotate(${changed("telescope") ? -8 : -28})"><rect x="-92" y="-24" width="184" height="48" rx="24" fill="${changed("telescope") ? "#7c6cff" : "#ffb340"}"/>
    <rect x="70" y="-32" width="42" height="64" rx="12" fill="#31556b"/><rect x="-118" y="-14" width="34" height="28" rx="8" fill="#31556b"/>
    <circle cx="34" cy="0" r="13" fill="#fff3d6"/></g>
  <path d="M520 330 L472 452M548 330 L590 452M534 390h34" stroke="#31556b" stroke-width="11" stroke-linecap="round"/>
  <g transform="translate(664 478)"><rect x="-8" y="-58" width="16" height="118" fill="#6b4632"/>
    <path d="M0-58 ${changed("trail-sign") ? "L-88-38 L-62-14 L0-28Z" : "L88-38 L62-14 L0-28Z"}" fill="#ffb340"/>
    <path d="M0-4 L${changed("trail-sign") ? "72" : "-72"} 14 L${changed("trail-sign") ? "48" : "-48"} 36 L0 24Z" fill="#53b7e8"/></g>
  <g>${[286, 356, 426].map((x) => `<rect x="${x}" y="478" width="12" height="66" fill="#6b4632"/>`).join("")}<path d="M272 500h180M272 528h180" stroke="#8a5a3b" stroke-width="9"/></g>
  <g transform="translate(356 504)"><rect x="-20" y="-34" width="40" height="52" rx="9" fill="#31556b"/><circle cy="-8" r="27" fill="url(#${p}-glow)"/>
    <path d="M0-24 L8-6 L0 14 L-8-6Z" fill="${changed("fence-lantern") ? "#53b7e8" : "#ffd166"}"/></g>
  <path d="M92 560q34-18 68 0M596 562q34-18 68 0" fill="none" stroke="#b9d7f2" stroke-width="6" stroke-linecap="round"/>`;
}

const RENDERERS = { harbor, conservatory, "night-market": nightMarket, observatory };

export function renderScene(level, side) {
  const changedIds = side === "right" ? new Set(level.differences.map((d) => d.id)) : new Set();
  const changed = (id) => changedIds.has(id);
  const prefix = `${level.id}-${side}`;
  return `<svg viewBox="0 0 800 600" role="img" aria-label="${esc(level.title)}, ${side} postcard" preserveAspectRatio="xMidYMid slice">${RENDERERS[level.id](prefix, changed)}</svg>`;
}
