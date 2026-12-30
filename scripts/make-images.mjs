// Tạo ảnh MINH HỌA (vector -> WebP). Thay bằng ảnh chụp sản phẩm thật trước khi bán hàng.
import sharp from "sharp";
import fs from "node:fs";

const defs = `<defs>
<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef3f8"/><stop offset="1" stop-color="#cbd8e6"/></linearGradient>
<linearGradient id="ws" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d5e0ec"/><stop offset=".3" stop-color="#ffffff"/><stop offset="1" stop-color="#c3d1e0"/></linearGradient>
<linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b8ae8"/><stop offset="1" stop-color="#0f4a96"/></linearGradient>
<linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b5688"/><stop offset="1" stop-color="#0d2b4d"/></linearGradient>
<linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fdcee"/><stop offset="1" stop-color="#1897b3"/></linearGradient>
<linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d8fa3"/><stop offset=".4" stop-color="#eef3f7"/><stop offset="1" stop-color="#8496aa"/></linearGradient>
<linearGradient id="lcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcebea"/><stop offset="1" stop-color="#c2d8d8"/></linearGradient>
<radialGradient id="sh"><stop offset="0" stop-color="#123b68" stop-opacity=".30"/><stop offset="1" stop-color="#123b68" stop-opacity="0"/></radialGradient>
</defs>`;
const F = `font-family="DejaVu Sans, Arial" text-anchor="middle"`;
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * 0.11}" fill="url(#sh)"/>`;
const t = (x, y, s, v, c = "#14313f", w = 700) => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" font-weight="${w}" ${F}>${v}</text>`;

// Mỗi hình vẽ trong khung 600x600
const art = {
  "may-do-huyet-ap": shadow(300, 488, 260) +
    `<path d="M345 390 C360 500 200 500 190 420" fill="none" stroke="#3d5573" stroke-width="12" stroke-linecap="round"/>
    <g><rect x="62" y="255" width="190" height="205" rx="80" fill="url(#n)"/><ellipse cx="157" cy="290" rx="92" ry="45" fill="#2d5c90"/><ellipse cx="157" cy="290" rx="55" ry="24" fill="#0b2440"/><rect x="66" y="340" width="182" height="62" fill="#3a6ea8" opacity=".6"/><path d="M88 372h120" stroke="#cfe4ff" stroke-width="5"/></g>
    <rect x="248" y="130" width="300" height="338" rx="42" fill="url(#w)" stroke="#b9c9da" stroke-width="2"/>
    <rect x="275" y="158" width="190" height="250" rx="18" fill="#123b68"/><rect x="285" y="168" width="170" height="230" rx="10" fill="url(#lcd)"/>
    ${t(385, 242, 66, "118")}${t(385, 322, 66, "76")}${t(385, 378, 34, "72")}
    ${t(305, 190, 14, "SYS")}${t(305, 270, 14, "DIA")}${t(305, 355, 14, "PUL")}
    <circle cx="507" cy="220" r="26" fill="url(#b)"/><circle cx="507" cy="295" r="18" fill="url(#ws)" stroke="#aebfd2"/><circle cx="507" cy="350" r="18" fill="url(#ws)" stroke="#aebfd2"/>
    <rect x="300" y="425" width="140" height="10" rx="5" fill="#21b8d5"/>`,
  "may-do-duong-huyet": shadow(300, 510, 240) +
    `<g transform="rotate(-8 225 300)"><rect x="120" y="120" width="210" height="370" rx="80" fill="url(#w)" stroke="#b7c7d9" stroke-width="2"/><rect x="148" y="180" width="154" height="150" rx="16" fill="#123b68"/><rect x="157" y="189" width="136" height="132" rx="9" fill="url(#lcd)"/>${t(225, 272, 58, "5.6")}${t(225, 304, 18, "mmol/L")}<circle cx="225" cy="390" r="32" fill="url(#b)"/><rect x="200" y="98" width="50" height="34" rx="6" fill="#123b68"/><rect x="214" y="55" width="22" height="55" rx="3" fill="url(#c)"/></g>
    <g><rect x="355" y="250" width="140" height="255" rx="20" fill="url(#ws)"/><rect x="368" y="212" width="114" height="52" rx="14" fill="url(#b)"/><rect x="355" y="315" width="140" height="120" fill="url(#b)"/>${t(425, 370, 24, "QUE THỬ", "#fff")}${t(425, 402, 18, "DEMO", "#bfe0ff")}</g>
    <g transform="rotate(24 500 480)"><rect x="488" y="410" width="22" height="100" rx="5" fill="#fff" stroke="#9fb3c9"/><rect x="488" y="410" width="22" height="24" rx="3" fill="#21b8d5"/></g>`,
  "nhiet-ke": shadow(300, 470, 250) +
    `<g transform="rotate(-32 300 300)"><rect x="40" y="276" width="140" height="48" rx="24" fill="url(#m)"/><rect x="155" y="262" width="385" height="76" rx="38" fill="url(#w)" stroke="#b7c7d9" stroke-width="2"/><rect x="265" y="276" width="140" height="48" rx="10" fill="url(#lcd)" stroke="#123b68" stroke-width="5"/>${t(335, 312, 32, "36.6°")}<circle cx="465" cy="300" r="24" fill="url(#b)"/><path d="M190 270v60" stroke="#21b8d5" stroke-width="12"/></g>`,
  "may-do-spo2": shadow(300, 468, 220) +
    `<path d="M112 330 q0 -45 50 -45 h290 q45 0 45 45 v45 q0 55 -60 55 h-265 q-60 0 -60 -55z" fill="url(#b)"/>
    <rect x="112" y="170" width="385" height="160" rx="62" fill="url(#w)" stroke="#b7c7d9" stroke-width="2"/>
    <rect x="160" y="200" width="270" height="105" rx="20" fill="#0d2b4d"/>${t(232, 268, 52, "98", "#6fdcee")}${t(355, 268, 52, "72", "#8ff0b0")}${t(232, 292, 14, "%SpO2", "#cfe4ff")}${t(355, 292, 14, "PRbpm", "#cfe4ff")}
    <ellipse cx="128" cy="345" rx="30" ry="26" fill="#0b2440"/><circle cx="462" cy="255" r="17" fill="url(#c)"/>`,
  "may-xong-khi-dung": shadow(300, 505, 260) +
    `<path d="M250 390 C250 520 440 520 450 415" fill="none" stroke="#bcd3ea" stroke-width="14"/>
    <rect x="70" y="255" width="280" height="235" rx="60" fill="url(#w)" stroke="#b7c7d9" stroke-width="2"/><rect x="70" y="400" width="280" height="28" fill="url(#b)"/>
    <g stroke="#9db2c9" stroke-width="9" stroke-linecap="round"><path d="M120 300h110M120 325h110M120 350h110"/></g><circle cx="292" cy="325" r="30" fill="url(#c)"/>
    <g><rect x="425" y="305" width="55" height="110" rx="18" fill="#e8f3fc" stroke="#7fa3c7" stroke-width="3"/><rect x="432" y="355" width="41" height="45" rx="8" fill="url(#c)" opacity=".55"/><path d="M415 190 q38 -22 76 0 l12 95 q-50 35 -100 0z" fill="#dff1fb" fill-opacity=".85" stroke="#7fa3c7" stroke-width="3"/><rect x="437" y="270" width="32" height="42" fill="#cfe6f7" stroke="#7fa3c7" stroke-width="3"/></g>`,
  "ong-nghe": shadow(310, 525, 240) +
    `<g fill="none" stroke-linecap="round"><path d="M165 100 C110 110 120 250 215 310" stroke="url(#m)" stroke-width="18"/><path d="M365 100 C420 110 410 250 315 310" stroke="url(#m)" stroke-width="18"/>
    <path d="M215 310 Q265 345 315 310 M265 328 C255 520 440 545 455 385" stroke="#153f70" stroke-width="28"/><path d="M265 335 C258 505 430 530 447 390" stroke="#4d8fd8" stroke-width="5" opacity=".7"/></g>
    <ellipse cx="160" cy="98" rx="22" ry="17" fill="url(#n)"/><ellipse cx="370" cy="98" rx="22" ry="17" fill="url(#n)"/>
    <circle cx="458" cy="315" r="80" fill="url(#m)"/><circle cx="458" cy="315" r="58" fill="url(#w)" stroke="#7d8fa3" stroke-width="3"/><circle cx="458" cy="315" r="28" fill="none" stroke="#b9c9da" stroke-width="3"/><rect x="444" y="384" width="24" height="30" fill="url(#m)"/>`,
  "bom-kim-tiem": shadow(300, 500, 260) +
    `<g transform="translate(70 0)"><rect x="360" y="205" width="135" height="280" rx="30" fill="url(#ws)"/><rect x="395" y="155" width="65" height="60" rx="10" fill="url(#b)"/><rect x="360" y="285" width="135" height="130" fill="#fff" stroke="#bfd0e2"/>${t(427, 340, 22, "NaCl 0,9%", "#123b68")}${t(427, 375, 18, "DEMO", "#1769d2")}</g>
    ${[0, 1].map((i) => `<g transform="translate(${i * 45} ${i * 75 + 4}) rotate(-28 210 300)"><path d="M10 300h55" stroke="#8496aa" stroke-width="4"/><rect x="62" y="288" width="30" height="24" fill="url(#c)"/><rect x="90" y="268" width="230" height="64" rx="8" fill="#eef7fd" fill-opacity=".9" stroke="#7fa3c7" stroke-width="3"/>${[0,1,2,3,4,5,6,7].map((k) => `<path d="M${120 + k * 22} 270v${k % 2 ? 14 : 24}" stroke="#35597f" stroke-width="3"/>`).join("")}<rect x="320" y="253" width="14" height="94" rx="4" fill="url(#ws)" stroke="#8aa3bd"/><rect x="334" y="290" width="70" height="20" fill="url(#ws)"/><rect x="402" y="265" width="16" height="70" rx="6" fill="url(#b)"/></g>`).join("")}`,
  "gang-tay-khau-trang": shadow(300, 505, 260) +
    `<path d="M80 215l60-55h245l-55 55z" fill="#5fa0ee"/><path d="M330 215l55-55v230l-55 80z" fill="#0f4a96"/><rect x="80" y="215" width="250" height="255" fill="url(#b)"/><ellipse cx="220" cy="190" rx="70" ry="13" fill="#0c3568"/><path d="M175 190 q10 -65 38 -20 q18 -58 38 -5 q30 -28 22 25z" fill="#8fd9ea"/>
    ${t(205, 305, 30, "GĂNG TAY", "#fff")}${t(205, 340, 30, "Y TẾ", "#fff")}${t(170, 440, 15, "DEMO", "#cfe4ff", 500)}
    <g><path d="M300 345 q-55 30 0 120 M520 345 q55 30 0 120" fill="none" stroke="#fff" stroke-width="9"/><path d="M300 345 q-55 30 0 120 M520 345 q55 30 0 120" fill="none" stroke="#aebfd2" stroke-width="3"/><path d="M298 335 q112 -28 224 0 v130 q-112 28 -224 0z" fill="url(#c)"/><g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5"><path d="M298 370q112 -22 224 0M298 402q112 -22 224 0M298 434q112 -22 224 0"/></g></g>`,
  "bang-gac-so-cuu": shadow(300, 505, 270) +
    `<path d="M215 170v-30q0-22 22-22h126q22 0 22 22v30" fill="none" stroke="#123b68" stroke-width="22"/><rect x="95" y="165" width="410" height="285" rx="40" fill="url(#b)"/><path d="M95 262h410" stroke="#0c3568" stroke-width="6"/><rect x="160" y="245" width="34" height="42" rx="6" fill="url(#m)"/><rect x="406" y="245" width="34" height="42" rx="6" fill="url(#m)"/>
    <path d="M300 405c-62-38-72-92-37-103 20-6 33 6 37 18 4-12 17-24 37-18 35 11 25 65-37 103z" fill="#fff"/><path d="M262 350h22l10-18 15 36 9-18h20" fill="none" stroke="#1769d2" stroke-width="7" stroke-linejoin="round"/>
    ${[[120, 460, 48], [480, 470, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#w)" stroke="#b7c7d9" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="none" stroke="#cdd9e6" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * 0.25}" fill="#aebfd2"/>`).join("")}`,
  "xe-lan": shadow(305, 520, 250) +
    `<g fill="none" stroke="url(#m)" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"><path d="M160 105h40l28 250h185l45 120h40"/><path d="M215 255h165v100"/><path d="M240 355l120 110M360 355l-110 110"/></g>
    <path d="M188 130h38l20 205h-36z" fill="url(#n)"/><rect x="205" y="330" width="215" height="34" rx="14" fill="url(#n)"/><rect x="255" y="240" width="140" height="22" rx="11" fill="url(#b)"/>
    <circle cx="232" cy="405" r="113" fill="none" stroke="#25364a" stroke-width="22"/><circle cx="232" cy="405" r="90" fill="none" stroke="url(#m)" stroke-width="8"/>${[0,30,60,90,120,150].map((a) => `<path d="M142 405h180" stroke="#8496aa" stroke-width="3" transform="rotate(${a} 232 405)"/>`).join("")}<circle cx="232" cy="405" r="17" fill="url(#b)"/>
    <circle cx="455" cy="485" r="34" fill="#dbe5ef" stroke="#25364a" stroke-width="14"/><rect x="460" y="468" width="62" height="14" rx="6" fill="#25364a"/>`,
  "den-kham": shadow(300, 520, 210) +
    `<ellipse cx="300" cy="505" rx="145" ry="24" fill="url(#m)"/><rect x="288" y="230" width="24" height="272" fill="url(#m)"/><rect x="280" y="360" width="40" height="42" rx="8" fill="url(#b)"/>
    <path d="M300 240 Q310 110 410 135" fill="none" stroke="url(#m)" stroke-width="20" stroke-linecap="round"/><g transform="rotate(24 430 170)"><path d="M365 185q0-75 70-75t70 75z" fill="url(#w)" stroke="#aebfd2" stroke-width="3"/><ellipse cx="435" cy="186" rx="70" ry="18" fill="#123b68"/><ellipse cx="435" cy="186" rx="48" ry="11" fill="#dff8ff"/></g><circle cx="300" cy="240" r="22" fill="url(#n)"/>`,
  "can-suc-khoe": shadow(300, 472, 275) +
    `<path d="M75 385h450v35q0 35-40 35H115q-40 0-40-35z" fill="url(#m)"/><path d="M130 165h340q25 0 30 22l27 195q4 30-30 30H103q-34 0-30-30l27-195q5-22 30-22z" fill="url(#w)" stroke="#aebfd2" stroke-width="3"/>
    <rect x="225" y="195" width="150" height="65" rx="14" fill="#0d2b4d"/>${t(300, 241, 36, "60.0", "#6fdcee")}<g fill="url(#m)"><ellipse cx="180" cy="335" rx="52" ry="42"/><ellipse cx="420" cy="335" rx="52" ry="42"/></g><path d="M262 340h76" stroke="#21b8d5" stroke-width="10" stroke-linecap="round"/>`,
};

const svg = (inner, w = 600, h = 600, bg = `<rect width="100%" height="100%" fill="#f3f8fd"/>`) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}${bg}${inner}</svg>`;
const save = (s, f, q = 90) => sharp(Buffer.from(s)).webp({ quality: q }).toFile(f);

fs.mkdirSync("public/images", { recursive: true });
for (const [name, inner] of Object.entries(art)) {
  await save(svg(inner), `public/images/${name}-minh-hoa.webp`);
}

// Banner: bố cục nhóm sản phẩm trên bục studio
const place = (k, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${art[k]}</g>`;
const hero =
  `<ellipse cx="480" cy="330" rx="400" ry="290" fill="#ffffff" opacity=".65"/>
   <ellipse cx="480" cy="615" rx="440" ry="78" fill="#d3e6f8"/><ellipse cx="480" cy="598" rx="440" ry="72" fill="#ffffff"/>` +
  place("ong-nghe", 40, 0, 0.82) + place("bang-gac-so-cuu", 445, 75, 0.74) +
  place("may-do-huyet-ap", 180, 185, 0.96) + place("may-do-duong-huyet", 0, 335, 0.58) +
  place("may-do-spo2", 610, 390, 0.5) + place("nhiet-ke", 355, 490, 0.4);
await save(svg(hero, 960, 720, ""), "public/images/bo-thiet-bi-y-te-minh-hoa.webp", 92);

// Ảnh Open Graph
await sharp(Buffer.from(svg(
  `<g transform="translate(560 20) scale(.95)">${art["may-do-huyet-ap"]}</g>
   <text x="70" y="270" font-family="DejaVu Sans" font-weight="700" font-size="54" fill="#123b68">Thiết bị y tế</text>
   <text x="70" y="340" font-family="DejaVu Sans" font-weight="700" font-size="54" fill="#1769d2">Vật tư y tế</text>
   <text x="70" y="400" font-family="DejaVu Sans" font-size="28" fill="#263746">Bán lẻ và báo giá sỉ</text>`,
  1200, 630, `<rect width="100%" height="100%" fill="#eaf5ff"/>`))).jpeg({ quality: 88 }).toFile("public/images/og-thiet-bi-y-te.jpg");

// Ảnh tổng hợp để kiểm tra
const files = Object.keys(art).map((k) => `public/images/${k}-minh-hoa.webp`);
await sharp({ create: { width: 1600, height: 1200, channels: 3, background: "#888" } })
  .composite(await Promise.all(files.map(async (f, i) => ({ input: await sharp(f).resize(396, 396).toBuffer(), left: (i % 4) * 401, top: Math.floor(i / 4) * 401 }))))
  .png().toFile("/tmp/sheet.png");
console.log("ok", files.length);
