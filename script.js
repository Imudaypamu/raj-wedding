/* ==========================================================
   Raj Kiran & Sushma — Wedding Invitation
   ========================================================== */

// ---- Settings you can change ----
// WhatsApp number that receives RSVPs (country code + number, no "+"), e.g. "919876543210".
// Leave empty to let the guest choose who to send it to.
const RSVP_WHATSAPP = "";

const WEDDING = new Date("2026-12-12T10:00:00+05:30");
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=CSI+Church+Kocherla+Kalidindi+Mandal+Eluru+Andhra+Pradesh";
const VENUE = "CSI Church, Kocherla Village, Kalidindi Mandal, Eluru Dist, Andhra Pradesh";

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);

/* ---------------- Translations ---------------- */
const T = {
  en: {
    gateKicker: "Wedding Invitation",
    gateBtn: "Open Invitation",
    blessing: "In the name of our Lord Jesus Christ",
    inviteLead: "By the abundant grace of God, we joyfully invite you to the holy matrimony of",
    groomShort: "Raj Kiran",
    brideShort: "Sushma",
    weds: "weds",
    heroDate: "Saturday · 12 December 2026 · 10:00 AM",
    heroVenue: "CSI Church, Kocherla",
    verseText: "“What therefore God hath joined together, let not man put asunder.”",
    verseRef: "— Mark 10:9",
    coupleTitle: "The Blessed Couple",
    groomRole: "The Groom",
    brideRole: "The Bride",
    groomName: "Chi. Pamu Raj Kiran",
    groomParents: "S/o Sri. Pamu Kantha Rao<br>&amp; Smt. Lakshmamma",
    brideName: "Chi.La.Sou. Kokkiri Sushma",
    brideParents: "D/o Sri. Kokkiri Raj Kumar<br>&amp; Smt. Rajeswari",
    countTitle: "Counting down to the blessed day",
    days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
    married: "Praise the Lord — they are now husband &amp; wife!",
    eventsTitle: "Wedding Day",
    wedTitle: "Holy Matrimony",
    wedTime: "Saturday, 12 December 2026 · 10:00 AM",
    venueFull: "CSI Church, Kocherla Village,<br>Kalidindi Mandal, Eluru Dist, Andhra Pradesh",
    officiatedBy: "Solemnised by",
    officiants: "Rev. P. Sangeetha Rao<br>&amp; Dasari Nelson",
    lunchTitle: "Wedding Lunch",
    lunchTime: "Saturday, 12 December 2026 · 12:30 PM",
    lunchNote: "Please stay and share a festive meal with us.",
    addCal: "Add to Calendar",
    rsvpTitle: "Will you bless us with your presence?",
    rsvpSub: "Tell us below — but choose wisely 😉",
    yes: "Yes, I'll be there!",
    no: "Sorry, can't come",
    tease: [
      "Oops! That button is shy 😄",
      "Nope — you have to come!",
      "Try again… or maybe not 😉",
      "God has other plans for you — the wedding! 🙏",
      "You can't catch me! 😂",
      "The green light is on the other button ❤️",
      "Still trying? Just say yes! 💛",
    ],
    thanksTitle: "Praise God! See you there 🙏",
    thanksText: "Your presence will make our joy complete.",
    namePh: "Your name",
    guestsLabel: "Guests",
    sendRsvp: "Send RSVP on WhatsApp",
    locTitle: "Find the Church",
    scanQR: "Scan to open the location in Google Maps",
    directions: "Get Directions",
    familyTitle: "With Love &amp; Prayers",
    familyText: "Your gracious presence and blessings will make this day complete. Kindly join us to witness this sacred union and bless the couple.",
    inviters: "Invited by",
    hosts: "Sri. Pamu Kantha Rao &amp; Smt. Lakshmamma<br>and family",
    share: "Share Invitation",
    footVerse: "“Love never fails.” — 1 Corinthians 13:8",
    together: "Together with their families",
    addGcal: "Add to Google Calendar",
    downloadIcs: "Download calendar file",
    waShare: "Share on WhatsApp",
    blessTitle: "Bless the Couple",
    blessSub: "Tap the dove to send your prayers and blessings — as many times as you like!",
    blessCount: "Your blessings",
    footFamily: "With love,<br>the Pamu family &amp; the Kokkiri family",
    rsvpMsg: (n, g) => `RSVP 💛\n${n} will attend the wedding of Raj Kiran & Sushma (${g} guest${g > 1 ? "s" : ""}).\nSat, 12 Dec 2026 · 10:00 AM · CSI Church, Kocherla.`,
    shareMsg: "You are invited to the wedding of Raj Kiran & Sushma — Sat, 12 Dec 2026, 10:00 AM, CSI Church, Kocherla.",
  },
  te: {
    gateKicker: "శుభ వివాహ ఆహ్వానం",
    gateBtn: "ఆహ్వానం తెరవండి",
    blessing: "ప్రభువైన యేసుక్రీస్తు నామమున",
    inviteLead: "దేవుని అపారమైన కృపచేత జరుగనున్న పరిశుద్ధ వివాహ మహోత్సవమునకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము",
    groomShort: "రాజ్ కిరణ్",
    brideShort: "సుష్మ",
    weds: "మరియు",
    heroDate: "శనివారం · 12 డిసెంబర్ 2026 · ఉదయం 10:00",
    heroVenue: "సి.ఎస్.ఐ. చర్చి, కొచ్చెర్ల",
    verseText: "“కాబట్టి దేవుడు జతపరచినవారిని మనుష్యుడు వేరుపరచకూడదు”",
    verseRef: "— మార్కు 10:9",
    coupleTitle: "నూతన వధూవరులు",
    groomRole: "వరుడు",
    brideRole: "వధువు",
    groomName: "చి. పాము రాజ్ కిరణ్",
    groomParents: "శ్రీ పాము కాంతారావు &amp;<br>శ్రీమతి లక్ష్మమ్మ గార్ల కుమారుడు",
    brideName: "చి.ల.సౌ. కొక్కిరి సుష్మ",
    brideParents: "శ్రీ కొక్కిరి రాజ్ కుమార్ &amp;<br>శ్రీమతి రాజేశ్వరి గార్ల కుమార్తె",
    countTitle: "శుభ ముహూర్తానికి మిగిలిన సమయం",
    days: "రోజులు", hours: "గంటలు", minutes: "నిమిషాలు", seconds: "సెకన్లు",
    married: "ప్రభువుకు స్తోత్రం — వారు ఇప్పుడు భార్యాభర్తలు!",
    eventsTitle: "వివాహ కార్యక్రమాలు",
    wedTitle: "వివాహ మహోత్సవం",
    wedTime: "శనివారం, 12 డిసెంబర్ 2026 · ఉదయం 10:00 గం.",
    venueFull: "సి.ఎస్.ఐ. చర్చి, కొచ్చెర్ల గ్రామం,<br>కలిదిండి మండలం, ఏలూరు జిల్లా, ఆంధ్రప్రదేశ్",
    officiatedBy: "వివాహం జరిపించువారు",
    officiants: "రెవ. పి. సంగీత రావు గారు<br>&amp; దాసరి నెల్సన్ గారు",
    lunchTitle: "విందు భోజనం",
    lunchTime: "శనివారం, 12 డిసెంబర్ 2026 · మధ్యాహ్నం 12:30 గం.",
    lunchNote: "దయచేసి మాతో కలిసి విందు భోజనం స్వీకరించండి.",
    addCal: "క్యాలెండర్‌లో చేర్చండి",
    rsvpTitle: "మీరు మా వివాహానికి వస్తున్నారా?",
    rsvpSub: "మీ సమాధానం తెలియజేయండి — జాగ్రత్తగా ఎంచుకోండి 😉",
    yes: "తప్పకుండా వస్తాను!",
    no: "రాలేను",
    tease: [
      "అయ్యో! అలా అనకండి 😄",
      "మీరు తప్పక రావాలి!",
      "ఈ బటన్ పనిచేయదు 😉",
      "ఇంకోసారి ఆలోచించండి 🙏",
      "నన్ను పట్టుకోలేరు! 😂",
      "'వస్తాను' బటన్ నొక్కండి ❤️",
      "ఇంకా ప్రయత్నిస్తున్నారా? 'వస్తాను' అనండి! 💛",
    ],
    thanksTitle: "దేవునికి స్తోత్రం! అక్కడ కలుద్దాం 🙏",
    thanksText: "మీ రాక మా ఆనందాన్ని సంపూర్ణం చేస్తుంది.",
    namePh: "మీ పేరు",
    guestsLabel: "అతిథుల సంఖ్య",
    sendRsvp: "WhatsApp లో తెలియజేయండి",
    locTitle: "చర్చి చిరునామా",
    scanQR: "Google Maps లో లొకేషన్ కోసం స్కాన్ చేయండి",
    directions: "దారి చూపించు",
    familyTitle: "ప్రేమతో, ప్రార్థనలతో",
    familyText: "మీ రాక, మీ ఆశీర్వాదాలు ఈ శుభదినాన్ని సంపూర్ణం చేస్తాయి. దయచేసి విచ్చేసి నూతన వధూవరులను ఆశీర్వదించండి.",
    inviters: "ఆహ్వానించువారు",
    hosts: "శ్రీ పాము కాంతారావు &amp; శ్రీమతి లక్ష్మమ్మ<br>మరియు కుటుంబ సభ్యులు",
    share: "ఆహ్వానాన్ని పంచుకోండి",
    footVerse: "“ప్రేమ శాశ్వతకాలముండును.” — 1 కొరింథీ 13:8",
    together: "కుటుంబ సభ్యులందరితో కలిసి",
    addGcal: "Google క్యాలెండర్‌లో చేర్చండి",
    downloadIcs: "క్యాలెండర్ ఫైల్ డౌన్‌లోడ్",
    waShare: "WhatsApp లో పంచుకోండి",
    blessTitle: "వధూవరులను ఆశీర్వదించండి",
    blessSub: "మీ ప్రార్థనలు, ఆశీర్వాదాలు పంపడానికి పావురాన్ని తాకండి — ఎన్నిసార్లైనా!",
    blessCount: "మీ ఆశీర్వాదాలు",
    footFamily: "ప్రేమతో,<br>పాము కుటుంబం &amp; కొక్కిరి కుటుంబం",
    rsvpMsg: (n, g) => `RSVP 💛\n${n} రాజ్ కిరణ్ & సుష్మ గార్ల వివాహానికి వస్తున్నారు (${g} మంది).\nశనివారం, 12 డిసెంబర్ 2026 · ఉదయం 10:00 · సి.ఎస్.ఐ. చర్చి, కొచ్చెర్ల.`,
    shareMsg: "రాజ్ కిరణ్ & సుష్మ గార్ల వివాహానికి మీకు ఆహ్వానం — శనివారం, 12 డిసెంబర్ 2026, ఉదయం 10:00, సి.ఎస్.ఐ. చర్చి, కొచ్చెర్ల.",
  },
};

let lang = localStorage.getItem("lang") === "te" ? "te" : "en";
const toggle = $("#langToggle");

function applyLang(l) {
  const dict = T[l];
  document.documentElement.lang = l;
  document.body.classList.toggle("te", l === "te");
  toggle.setAttribute("aria-checked", String(l === "te"));
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (typeof v === "string") el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = dict[el.dataset.i18nPh]));
  const tease = $("#tease");
  if (tease.textContent) tease.textContent = dict.tease[teaseIdx % dict.tease.length];
}

toggle.addEventListener("click", () => {
  lang = lang === "en" ? "te" : "en";
  localStorage.setItem("lang", lang);
  document.body.classList.add("switching");
  setTimeout(() => {
    applyLang(lang);
    document.body.classList.remove("switching");
    if (noBtn.classList.contains("free")) placeNo(true);
  }, 300);
});

/* ---------------- Gate opening ---------------- */
const gate = $("#gate");
$("#openBtn").addEventListener("click", () => {
  gate.classList.add("open");
  setTimeout(() => {
    document.body.classList.remove("locked");
    document.body.classList.add("opened");
    gate.classList.add("gone");
    burst(innerWidth / 2, innerHeight * 0.4, 46);
  }, 1500);
  setTimeout(() => gate.remove(), 2700);
});

/* ---------------- Scroll progress + parallax ---------------- */
const progress = $("#progress");
const clouds = $("#clouds");
let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    if (!reduceMotion) clouds.style.transform = `translateY(${scrollY * -0.12}px)`;
    ticking = false;
  });
}, { passive: true });

/* ---------------- Reveal on scroll ---------------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  });
}, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------------- Countdown ---------------- */
const cd = { d: $("#cd-d"), h: $("#cd-h"), m: $("#cd-m"), s: $("#cd-s") };
const pad = (n) => String(n).padStart(2, "0");
function setNum(el, v) {
  if (el.textContent === v) return;
  el.textContent = v;
  el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick");
}
function tick() {
  const diff = WEDDING - Date.now();
  if (diff <= 0) {
    $("#timer").hidden = true;
    $("#married").hidden = false;
    return;
  }
  const s = Math.floor(diff / 1000);
  setNum(cd.d, pad(Math.floor(s / 86400)));
  setNum(cd.h, pad(Math.floor((s % 86400) / 3600)));
  setNum(cd.m, pad(Math.floor((s % 3600) / 60)));
  setNum(cd.s, pad(s % 60));
}
tick();
setInterval(tick, 1000);

/* ---------------- Calendar links ---------------- */
function calLink(title, start, end) {
  const u = new URL("https://calendar.google.com/calendar/render");
  u.searchParams.set("action", "TEMPLATE");
  u.searchParams.set("text", title);
  u.searchParams.set("dates", `${start}/${end}`);
  u.searchParams.set("details", "Holy Matrimony of Chi. Pamu Raj Kiran & Chi.La.Sou. Kokkiri Sushma. Solemnised by Rev. P. Sangeetha Rao & Dasari Nelson.\nDirections: " + MAPS_URL);
  u.searchParams.set("location", VENUE);
  return u.toString();
}
// times in UTC (IST - 5:30)
$("#calWedding").href = calLink("Wedding of Raj Kiran & Sushma", "20261212T043000Z", "20261212T063000Z");
$("#calLunch").href = calLink("Wedding Lunch — Raj Kiran & Sushma", "20261212T070000Z", "20261212T090000Z");
$("#dirBtn").href = MAPS_URL;
$("#calMain").href = $("#calWedding").href;

// .ics file with both events (works with Apple / Outlook / any calendar)
$("#icsBtn").addEventListener("click", () => {
  const ev = (uid, title, s, e) => [
    "BEGIN:VEVENT", `UID:${uid}@rajkiran-sushma`, "DTSTAMP:20261101T000000Z",
    `DTSTART:${s}`, `DTEND:${e}`, `SUMMARY:${title}`,
    `LOCATION:${VENUE.replace(/,/g, "\\,")}`,
    "DESCRIPTION:Holy Matrimony of Chi. Pamu Raj Kiran & Chi.La.Sou. Kokkiri Sushma",
    "END:VEVENT",
  ].join("\r\n");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RajKiranSushma//Wedding//EN",
    ev("wedding", "Wedding of Raj Kiran & Sushma", "20261212T043000Z", "20261212T063000Z"),
    ev("lunch", "Wedding Lunch — Raj Kiran & Sushma", "20261212T070000Z", "20261212T090000Z"),
    "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "RajKiran-Sushma-Wedding.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

$("#waShare").addEventListener("click", () => {
  window.open("https://wa.me/?text=" + encodeURIComponent(T[lang].shareMsg + " " + location.href), "_blank", "noopener");
});

/* ---------------- Bless the couple ---------------- */
let blessings = Number(localStorage.getItem("blessings")) || 0;
const blessNum = $("#blessNum");
blessNum.textContent = blessings;
$("#blessBtn").addEventListener("click", (e) => {
  blessings++;
  localStorage.setItem("blessings", blessings);
  blessNum.textContent = blessings;
  blessNum.classList.remove("tick"); void blessNum.offsetWidth; blessNum.classList.add("tick");
  const f = document.createElement("span");
  f.className = "float-bless";
  f.textContent = ["🕊️", "💛", "🙏", "✝", "🤍"][blessings % 5];
  const r = e.currentTarget.getBoundingClientRect();
  f.style.left = r.left + r.width / 2 + "px";
  f.style.top = r.top + "px";
  f.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
  document.body.appendChild(f);
  f.addEventListener("animationend", () => f.remove());
});

/* ---------------- Location QR ---------------- */
(function makeQR() {
  const box = $("#qr");
  if (window.QRCode) {
    new QRCode(box, { text: MAPS_URL, width: 340, height: 340, colorDark: "#2f2a45", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
  } else {
    const img = new Image();
    img.alt = "QR code for church location";
    img.src = "https://api.qrserver.com/v1/create-qr-code/?size=340x340&color=2f2a45&data=" + encodeURIComponent(MAPS_URL);
    box.appendChild(img);
  }
})();

/* ---------------- RSVP game ---------------- */
const arena = $("#arena");
const yesBtn = $("#yesBtn");
const noBtn = $("#noBtn");
const teaseEl = $("#tease");
let teaseIdx = -1;
let dodges = 0;
let lastDodge = 0;

function placeNo(keepInside) {
  const a = arena.getBoundingClientRect();
  const nb = noBtn.getBoundingClientRect();
  const y = yesBtn.getBoundingClientRect();
  const maxX = Math.max(0, a.width - nb.width);
  const maxY = Math.max(0, a.height - nb.height);
  const curX = nb.left - a.left, curY = nb.top - a.top;
  let x, yy, tries = 0;
  do {
    x = Math.random() * maxX;
    yy = Math.random() * maxY;
    tries++;
    const overlapsYes = !(x + nb.width + 12 < y.left - a.left || x > y.right - a.left + 12 ||
                          yy + nb.height + 12 < y.top - a.top || yy > y.bottom - a.top + 12);
    const farEnough = keepInside || Math.hypot(x - curX, yy - curY) > 110;
    if (!overlapsYes && farEnough) break;
  } while (tries < 40);
  if (!noBtn.classList.contains("free")) {
    // freeze current position first so the jump animates smoothly
    noBtn.style.left = curX + "px";
    noBtn.style.top = curY + "px";
    noBtn.classList.add("free");
    void noBtn.offsetWidth;
  }
  noBtn.style.left = x + "px";
  noBtn.style.top = yy + "px";
}

function dodge(e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const now = performance.now();
  if (now - lastDodge < 180) return;
  lastDodge = now;
  dodges++;
  placeNo(false);
  noBtn.classList.remove("wiggle"); void noBtn.offsetWidth; noBtn.classList.add("wiggle");
  teaseIdx++;
  const list = T[lang].tease;
  teaseEl.textContent = list[teaseIdx % list.length];
  teaseEl.classList.remove("pop"); void teaseEl.offsetWidth; teaseEl.classList.add("pop");
  const scale = Math.min(1 + dodges * 0.07, 1.45);
  yesBtn.style.transform = `scale(${scale})`;
}

// Runs away before you can touch it
noBtn.addEventListener("pointerenter", dodge);
noBtn.addEventListener("pointerdown", dodge);
noBtn.addEventListener("touchstart", dodge, { passive: false });
noBtn.addEventListener("click", dodge);
noBtn.addEventListener("focus", () => dodge());
arena.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const r = noBtn.getBoundingClientRect();
  const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
  const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
  if (Math.hypot(dx, dy) < 40) dodge();
});
addEventListener("resize", () => { if (noBtn.classList.contains("free")) placeNo(true); });

// Yes!
function showThanks(celebrate) {
  arena.hidden = true;
  teaseEl.hidden = true;
  $(".rsvp-sub").hidden = true;
  $("#thanks").hidden = false;
  const saved = localStorage.getItem("rsvpName");
  if (saved) $("#guestName").value = saved;
  if (celebrate) {
    const r = yesBtn.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 70);
  }
}
yesBtn.addEventListener("click", () => {
  const r = yesBtn.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 70);
  localStorage.setItem("rsvp", "yes");
  setTimeout(() => showThanks(false), 350);
});
if (localStorage.getItem("rsvp") === "yes") showThanks(false);

let guests = Number(localStorage.getItem("rsvpGuests")) || 1;
const guestOut = $("#guestCount");
guestOut.textContent = guests;
$("#minus").addEventListener("click", () => { guests = Math.max(1, guests - 1); guestOut.textContent = guests; });
$("#plus").addEventListener("click", () => { guests = Math.min(20, guests + 1); guestOut.textContent = guests; });

$("#rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#guestName").value.trim();
  if (!name) return;
  localStorage.setItem("rsvpName", name);
  localStorage.setItem("rsvpGuests", guests);
  const text = encodeURIComponent(T[lang].rsvpMsg(name, guests));
  const url = RSVP_WHATSAPP ? `https://wa.me/${RSVP_WHATSAPP}?text=${text}` : `https://wa.me/?text=${text}`;
  window.open(url, "_blank", "noopener");
});

/* ---------------- Share ---------------- */
$("#shareBtn").addEventListener("click", async () => {
  const text = T[lang].shareMsg;
  if (navigator.share) {
    try { await navigator.share({ title: "Raj Kiran ✝ Sushma", text, url: location.href }); } catch (_) {}
  } else {
    window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + location.href), "_blank", "noopener");
  }
});

/* ---------------- Celebration burst ---------------- */
const burstLayer = $("#burst");
function burst(x, y, n) {
  if (reduceMotion) return;
  const colors = ["#c39a3e", "#f2deaa", "#ffffff", "#e8c874", "#f7c6d0"];
  const hearts = ["💛", "🤍", "✝", "🕊️"];
  for (let i = 0; i < n; i++) {
    const b = document.createElement("span");
    const isHeart = i % 6 === 0;
    b.className = "bit" + (isHeart ? " heart" : "");
    if (isHeart) b.textContent = hearts[(i / 6) % hearts.length | 0];
    else {
      b.style.background = colors[i % colors.length];
      b.style.borderRadius = i % 2 ? "50%" : "2px";
      b.style.boxShadow = "0 0 6px rgba(255,214,120,.8)";
    }
    const ang = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 260;
    b.style.left = x + "px";
    b.style.top = y + "px";
    b.style.setProperty("--x", Math.cos(ang) * dist + "px");
    b.style.setProperty("--y", Math.sin(ang) * dist + 160 + "px");
    b.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
    b.style.animationDelay = Math.random() * 0.15 + "s";
    burstLayer.appendChild(b);
    b.addEventListener("animationend", () => b.remove());
  }
}

/* ---------------- Heavenly sparkles (canvas) ---------------- */
(function sparkles() {
  if (reduceMotion) return;
  const c = $("#sparkles");
  const ctx = c.getContext("2d");
  let w, h, dpr, parts = [];
  const trail = [];

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr;
    h = c.height = innerHeight * dpr;
    const count = Math.round(Math.min(70, (innerWidth * innerHeight) / 18000));
    parts = Array.from({ length: count }, () => make(true));
  }
  function make(anywhere) {
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 20,
      r: (Math.random() * 1.8 + 0.6) * dpr,
      vy: (Math.random() * 0.25 + 0.08) * dpr,
      vx: (Math.random() - 0.5) * 0.15 * dpr,
      p: Math.random() * Math.PI * 2,
      sp: Math.random() * 0.02 + 0.008,
    };
  }
  function glow(x, y, r, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
    g.addColorStop(0, `rgba(255,245,210,${a})`);
    g.addColorStop(0.4, `rgba(232,200,116,${a * 0.5})`);
    g.addColorStop(1, "rgba(232,200,116,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const s of parts) {
      s.y -= s.vy; s.x += s.vx + Math.sin(s.p) * 0.1; s.p += s.sp;
      if (s.y < -20) Object.assign(s, make(false));
      const a = 0.35 + Math.sin(s.p * 2) * 0.3 + 0.3;
      glow(s.x, s.y, s.r, Math.max(0, a));
      if (s.r > 2 * dpr) { // little star twinkle cross
        ctx.strokeStyle = `rgba(255,250,230,${a * 0.6})`;
        ctx.lineWidth = 0.6 * dpr;
        ctx.beginPath();
        ctx.moveTo(s.x - s.r * 3, s.y); ctx.lineTo(s.x + s.r * 3, s.y);
        ctx.moveTo(s.x, s.y - s.r * 3); ctx.lineTo(s.x, s.y + s.r * 3);
        ctx.stroke();
      }
    }
    for (let i = trail.length - 1; i >= 0; i--) {
      const t = trail[i];
      t.life -= 0.03; t.y += 0.4 * dpr;
      if (t.life <= 0) { trail.splice(i, 1); continue; }
      glow(t.x, t.y, t.r, t.life);
    }
    requestAnimationFrame(frame);
  }
  if (matchMedia("(pointer: fine)").matches) {
    addEventListener("pointermove", (e) => {
      if (trail.length > 60) return;
      trail.push({ x: e.clientX * dpr, y: e.clientY * dpr, r: (Math.random() * 1.4 + 0.8) * dpr, life: 1 });
    }, { passive: true });
  }
  addEventListener("resize", resize);
  resize();
  frame();
})();

/* ---------------- Init ---------------- */
applyLang(lang);
