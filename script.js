/* ========================================
   EDIT ME - BIRTHDAY CONFIGURATION
======================================== */
const CONFIG = {
  name: "you",
  photo: "assets/birthday-sticker.png",
  cssOutline: false,
  hatOverlay: false,

  song: { title: "I DO", artist: "Justin Bieber", src: "assets/music.mp3" },

  birthdayMessage: [
    "Dear Fazila,",
    "Happy birthday baby!",
    "I’m so grateful you came into this world. It’s a brighter, happier place because you’re in it.",
    "I wish I could be there to celebrate with you today, but even from far away, I’m cheering you on and sending you all my love. I hope this new chapter brings you happiness, beautiful memories, and everything you’ve been wishing for.",
    "You deserve all the good things in the world. I miss you so much, baby, and I can’t wait until we get to celebrate together. Have the loveliest birthday! ❤️"
  ],

  notes: [
    { icon: "😄", text: "Hope this year brings you plenty of good laughs and little things that make you smile my love." },
    { icon: "🌼", text: "Hope you find happiness in the big moments and the quiet, ordinary ones toooo." },
    { icon: "📷", text: "I hope this year brings you good memories, new experiences, and more of the things you enjoy." },
    { icon: "⭐", text: "Hope the things you’ve been hoping for start falling into place, one by one." },
    { icon: "🙏", text: "I’m really glad that you’re you, baby. Life feels sooo much better with you in it." },
    { icon: "💗", text: "You deserve a life that feels good, a heart that feels at ease, and love that feels like home." },
    { icon: "☀️", text: "Hope the year ahead brings you peaceful days, good news, and plenty of time to do what you love." },
    { icon: "🧭", text: "Hope you get to try new things, go at your own pace, and enjoy wherever life takes you." },
    { icon: "🌱", text: "When things get tough, I hope you remember you don’t have to figure it all out at once. I’m here for you." },
    { icon: "💌", text: "I hope you feel loved today and always. I’m looking forward to the day I finally get to celebrate with you in person!" }
  ],

  letter: [
    "before this day ends, i just want you to know how grateful i am that you exist.",
    "i don’t think i’ll ever find enough words to explain how grateful i am to have you in my life. you’re such a kind person, and being close to you feels safe and comforting. i admire your gentle heart, your patience, and the quiet strength you carry with you. no matter what happens, i hope you always remember how special you are.",
    "getting to know you and sharing this new chapter together has made me so happy. i love the way you care, the way you listen, and how you can make things feel calmer just by being yourself. sometimes i just think about how lucky i am to have you in my life.",
    "thank you for letting me into your world, baby. i know neither of us is perfect, but i’m grateful for what we’re building together, for every conversation, every laugh, and all the little moments that make me feel closer to you. i’m so grateful to have you, beautiful.",
    "i hope this birthday brings you the happiness, peace, and lovely surprises you deserve. i’m excited for all the memories we still get to make, all the things we’ll learn about each other, and all the ways we’ll grow together.",
    "i love you more than i can fully explain, baby. i love you above the moon and beyond the stars.",
    "happy birthday once again. i love you tons meanie🤍"
  ],

  footer: "Made with my love, just for you.",

  balloonColors: {
    cream:  ["#7A1F2E", "#C97B84", "#E8C98A", "#A8404F", "#D9A5A9", "#B5495B"],
    maroon: ["#FFF5E9", "#EBC9C4", "#E8C98A", "#C97B84", "#F2C9C9", "#D9A5A9"]
  },
  paperColors: ["#FFF5E9", "#EBC9C4", "#E8C98A", "#D9A5A9", "#F6E3C5"],
  confettiColors: ["#7A1F2E", "#C97B84", "#E8C98A", "#EBC9C4", "#A8404F"]
};

/* ========================================
   HELPERS
======================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => Math.random() * (b - a) + a;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Scroll yang aman di iOS (window.scrollTo lebih konsisten daripada scrollIntoView)
const behavior = () => (reduced ? "auto" : "smooth");
function goTo(el) {
  window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset, behavior: behavior() });
}
function center(el) {
  const r = el.getBoundingClientRect();
  const y = r.top + window.pageYOffset - Math.max(20, (window.innerHeight - r.height) / 2);
  window.scrollTo({ top: y, behavior: behavior() });
}

// Kunci layar sebelum amplop dibuka (overflow:hidden saja tidak cukup di iOS)
let locked = true;
document.addEventListener("touchmove", e => { if (locked) e.preventDefault(); }, { passive: false });

/* ========================================
   DECORATIONS
======================================== */
$$("[data-drip]").forEach(svg => {
  let h = `<rect width="1200" height="45" fill="${svg.dataset.drip}"/>`;
  for (let x = 20; x < 1200; x += 70) {
    const len = rand(40, 100), w = rand(26, 38);
    h += `<rect x="${x + rand(-10, 10)}" y="20" width="${w}" height="${len}" rx="${w / 2}" fill="${svg.dataset.drip}"/>`;
  }
  svg.innerHTML = h;
});

$$(".floaters").forEach(el => {
  const chars = el.dataset.chars.split(","), n = +el.dataset.count;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.textContent = chars[i % chars.length];
    s.style.cssText = `left:${rand(0, 96)}%;font-size:${rand(14, 30)}px;--d:${rand(9, 18)}s;--l:${-rand(0, 18)}s`;
    el.appendChild(s);
  }
});

$$(".balloons").forEach(el => {
  const pal = CONFIG.balloonColors[el.dataset.bg] || CONFIG.balloonColors.cream;
  const n = +el.dataset.balloons || 8, cols = shuffle([...pal]);
  for (let i = 0; i < n; i++) {
    const b = document.createElement("i"), side = i % 2 ? "left" : "right";
    b.style.cssText = `${side}:${rand(-2, 12)}%;top:${rand(10, 80)}%;--s:${rand(.65, 1.15)};background:${cols[i % cols.length]};animation-duration:${rand(4, 7)}s;animation-delay:${-rand(0, 6)}s`;
    el.appendChild(b);
  }
});

const conf = $("#confetti");
if (conf) CONFIG.confettiColors.forEach((c, k) => {
  for (let i = 0; i < 7; i++) {
    const e = document.createElement("i");
    e.style.cssText = `left:${rand(0, 98)}%;background:${c};--d:${rand(6, 12)}s;--l:${-rand(0, 12)}s;border-radius:${k % 2 ? "50%" : "2px"}`;
    conf.appendChild(e);
  }
});

/* ========================================
   BIRTHDAY PHOTO
======================================== */
const img = $("#stickerImg"), sticker = $("#sticker");
const PLACEHOLDER = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 330"><circle cx="150" cy="165" r="105" fill="#EBC9C4" stroke="#7A1F2E" stroke-width="6"/><circle cx="150" cy="150" r="44" fill="#FFF5E9"/><path d="M60 300c10-60 60-80 90-80s80 20 90 80z" fill="#FFF5E9"/><text x="150" y="322" font-family="sans-serif" font-size="14" text-anchor="middle" fill="#7A1F2E">Photo unavailable</text></svg>');
if (img) {
  img.onerror = () => { img.onerror = null; img.src = PLACEHOLDER; };
  if (img.getAttribute("src") !== CONFIG.photo) img.src = CONFIG.photo;
  if (img.complete && img.naturalWidth === 0) img.src = PLACEHOLDER; // gagal sebelum script jalan
}
if (CONFIG.cssOutline && sticker) sticker.classList.add("outline");
if (!CONFIG.hatOverlay) { const hat = $("#hat"); if (hat) hat.remove(); }

/* ========================================
   TYPEWRITER
======================================== */
function typeInto(el, text, speed = 26) {
  if (!el) return;
  el.textContent = text;
  if (reduced) return;
  el.style.minHeight = el.offsetHeight + "px";
  let i = 0; el.textContent = "";
  (function t() { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(t, speed); })();
}
let typed = false;
const bdayText = CONFIG.birthdayMessage.join("\n\n").replace(/\{name\}/g, CONFIG.name);

/* ========================================
   MUSIC PLAYER
======================================== */
const audio = $("#audio"), player = $("#player"), bar = $("#pBar");
$("#pTitle").textContent = CONFIG.song.title;
$("#pArtist").textContent = CONFIG.song.artist;
const fmt = s => isFinite(s) ? (s / 60 | 0) + ":" + String(s % 60 | 0).padStart(2, "0") : "0:00";

function setPlaying(p) {
  player.classList.toggle("playing", p);
  $("#pPlay").textContent = p ? "❚❚" : "▶";
  $("#pPlay").setAttribute("aria-label", p ? "Pause music" : "Play music");
}
audio.src = CONFIG.song.src;
audio.addEventListener("play", () => setPlaying(true));
audio.addEventListener("pause", () => setPlaying(false));
audio.addEventListener("timeupdate", () => {
  if (audio.duration) bar.value = audio.currentTime / audio.duration * 100;
  $("#pCur").textContent = fmt(audio.currentTime);
});
bar.addEventListener("input", () => { if (audio.duration) audio.currentTime = bar.value / 100 * audio.duration; });

$("#pPlay").addEventListener("click", () => {
  if (!audio.paused) { audio.pause(); return; }
  audio.play().catch(err => {
    $("#pTitle").textContent = "Unable to play music";
    $("#pArtist").textContent = "Please check the music file";
    console.error("Audio error:", err);
  });
});
audio.addEventListener("error", () => {
  const codes = { 1: "Playback cancelled", 2: "Network error", 3: "File corrupted or unsupported", 4: "Music file not found" };
  $("#pTitle").textContent = "Music error: " + (codes[audio.error && audio.error.code] || "Unknown error");
  $("#pArtist").textContent = "Check " + CONFIG.song.src;
});
$("#pMute").addEventListener("click", () => {
  audio.muted = !audio.muted;
  $("#pMute").textContent = audio.muted ? "🔇" : "🔊";
});

/* ========================================
   OPENING ENVELOPE
======================================== */
const env = $("#envelope");
env.addEventListener("click", () => {
  if (env.classList.contains("open")) return;
  env.classList.add("open");

  // play() harus dipanggil langsung di dalam tap agar diizinkan iOS Safari
  audio.play().catch(err => console.log("Music needs manual play:", err));

  player.classList.add("show");
  $("#dots").classList.add("show");

  setTimeout(() => {
    locked = false;
    document.documentElement.classList.remove("locked");
    document.body.classList.remove("locked");
    // beri waktu iOS menghitung ulang layout sebelum scroll
    setTimeout(() => goTo($("#birthday")), 120);
  }, reduced ? 100 : 2600);
});

/* ========================================
   SECTION REVEAL & NAVIGATION
======================================== */
// Garis tengah layar: section dianggap aktif saat melewati tengah layar
// (aman untuk section yang lebih tinggi dari layar HP)
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const sec = entry.target;
    $$("#dots button").forEach(b => b.setAttribute("aria-current", b.dataset.t === sec.id ? "true" : "false"));
    if (sec.id === "birthday") {
      sec.classList.add("in");
      if (!typed) { typed = true; setTimeout(() => typeInto($("#bdayMsg"), bdayText), 600); }
    }
  });
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
$$(".sec").forEach(s => io.observe(s));

$$("#dots button").forEach(b => b.addEventListener("click", () => {
  const t = document.getElementById(b.dataset.t);
  if (t) goTo(t);
}));

/* ========================================
   LITTLE NOTES / BOTTLE
======================================== */
const box = $("#notesBox"), bottle = $("#bottle");

const noteEls = CONFIG.notes.map((note, i) => {
  const b = document.createElement("button");
  b.className = "note"; b.type = "button"; b.textContent = note.icon;
  b.style.setProperty("--c", CONFIG.paperColors[i % CONFIG.paperColors.length]);
  b.setAttribute("aria-label", "Open note " + (i + 1));
  b.addEventListener("click", e => { e.stopPropagation(); openNote(i, b); });
  box.appendChild(b);
  return b;
});

function scatter() { // slot grid => catatan tidak saling menutupi
  const cols = 3, rows = Math.ceil(noteEls.length / cols);
  const slots = shuffle([...Array(cols * rows).keys()]);
  noteEls.forEach((el, i) => {
    const s = slots[i];
    el.style.left = ((s % cols + .5) / cols * 100 + rand(-2, 2)) + "%";
    el.style.top = (((s / cols | 0) + .5) / rows * 100 + rand(-2, 2)) + "%";
    el.style.setProperty("--r", rand(-12, 12) + "deg");
  });
}
scatter();

function shake() {
  bottle.classList.remove("shake");
  void bottle.offsetWidth;
  if (!reduced) bottle.classList.add("shake");
  setTimeout(scatter, 250);
  setTimeout(scatter, 600);
}
$("#shakeBtn").addEventListener("click", shake);
bottle.addEventListener("click", e => { if (!e.target.closest(".note")) shake(); });

/* ========================================
   NOTE MODAL
======================================== */
const modal = $("#modal");
let lastFocus = null;

function openNote(i, btn) {
  const n = CONFIG.notes[i];
  lastFocus = btn;
  btn.classList.add("read");
  $("#mIcon").textContent = n.icon;
  $("#mTitle").textContent = n.title || "A little note for you";
  $("#mText").textContent = n.text;
  modal.hidden = false;
  modal.classList.add("show");
  $("#mClose").focus();
}
function closeNote() {
  modal.classList.remove("show");
  modal.hidden = true;
  if (lastFocus) lastFocus.focus();
}
$("#mClose").addEventListener("click", closeNote);
$("#mShake").addEventListener("click", () => { closeNote(); center(bottle); setTimeout(shake, 300); });
modal.addEventListener("click", e => { if (e.target === modal) closeNote(); });
modal.addEventListener("touchmove", e => { if (!e.target.closest(".m-card")) e.preventDefault(); }, { passive: false });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeNote(); });

/* ========================================
   FINAL LETTER
======================================== */
$("#letterCard").innerHTML = CONFIG.letter
  .map((p, i) => `<p style="transition-delay:${i * .6 + 1}s">${p}</p>`).join("");
$("#madeWith").textContent = CONFIG.footer;

$("#openLetter").addEventListener("click", function () {
  this.disabled = true;
  $("#envelope2").classList.add("open");

  setTimeout(() => {
    $("#letterWrap").classList.add("show");
    $("#letterCard").classList.add("go");
    setTimeout(() => center($("#letterCard")), reduced ? 100 : 1400);
  }, reduced ? 50 : 1200);

  if (!reduced) {
    for (let i = 0; i < 14; i++) {
      const h = document.createElement("span");
      h.textContent = "♥";
      h.style.cssText = `left:${rand(5, 95)}%;font-size:${rand(18, 34)}px;--d:${rand(5, 9)}s;--l:${rand(0, 3)}s`;
      $("#letterHearts").appendChild(h);
    }
  }
});
