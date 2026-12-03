
/* ========================================
   EDIT ME - BIRTHDAY CONFIGURATION
======================================== */

const CONFIG = {
  name: "you",

  photo: "assets/birthday-sticker.png",

  cssOutline: false,
  hatOverlay: false,

  song: {
    title: "I DO",
    artist: "Justin Bieber",
    src: "assets/music.mp3"
  },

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
    cream: [
      "#7A1F2E", "#C97B84", "#E8C98A",
      "#A8404F", "#D9A5A9", "#B5495B"
    ],
    maroon: [
      "#FFF5E9", "#EBC9C4", "#E8C98A",
      "#C97B84", "#F2C9C9", "#D9A5A9"
    ]
  },

  paperColors: [
    "#FFF5E9", "#EBC9C4", "#E8C98A",
    "#D9A5A9", "#F6E3C5"
  ],

  confettiColors: [
    "#7A1F2E", "#C97B84", "#E8C98A",
    "#EBC9C4", "#A8404F"
  ]
};


/* ========================================
   HELPERS
======================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const reduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const rand = (a, b) => Math.random() * (b - a) + a;

const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.random() * (i + 1) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};


/* ========================================
   DECORATIONS
======================================== */

// Dripping decorations

$$("[data-drip]").forEach(svg => {
  let h = `
    <rect width="1200" height="45"
    fill="${svg.dataset.drip}"/>
  `;

  for (let x = 20; x < 1200; x += 70) {
    const len = rand(40, 100);
    const w = rand(26, 38);

    h += `
      <rect
        x="${x + rand(-10, 10)}"
        y="20"
        width="${w}"
        height="${len}"
        rx="${w / 2}"
        fill="${svg.dataset.drip}"
      />
    `;
  }

  svg.innerHTML = h;
});


// Floating hearts and flowers

$$(".floaters").forEach(el => {
  const chars = el.dataset.chars.split(",");
  const n = +el.dataset.count;

  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");

    s.textContent = chars[i % chars.length];

    s.style.cssText = `
      left:${rand(0, 96)}%;
      font-size:${rand(14, 30)}px;
      --d:${rand(9, 18)}s;
      --l:${-rand(0, 18)}s;
    `;

    el.appendChild(s);
  }
});


// Balloons

$$(".balloons").forEach(el => {
  const n = +el.dataset.balloons;

  const cols = shuffle([
    ...CONFIG.balloonColors[el.dataset.bg]
  ]);

  for (let i = 0; i < n; i++) {
    const b = document.createElement("i");

    const side = i % 2 ? "left" : "right";

    b.style.cssText = `
      ${side}:${rand(-2, 12)}%;
      top:${rand(10, 80)}%;
      --s:${rand(.65, 1.15)};
      background:${cols[i % cols.length]};
      animation-duration:${rand(4, 7)}s;
      animation-delay:${-rand(0, 6)}s;
    `;

    el.appendChild(b);
  }
});


// Confetti

const conf = $("#confetti");

if (conf) {
  CONFIG.confettiColors.forEach((c, k) => {
    for (let i = 0; i < 7; i++) {
      const e = document.createElement("i");

      e.style.cssText = `
        left:${rand(0, 98)}%;
        background:${c};
        --d:${rand(6, 12)}s;
        --l:${-rand(0, 12)}s;
        border-radius:${k % 2 ? "50%" : "2px"};
      `;

      conf.appendChild(e);
    }
  });
}


/* ========================================
   BIRTHDAY PHOTO
======================================== */

const img = $("#stickerImg");
const sticker = $("#sticker");

const PLACEHOLDER =
  "data:image/svg+xml," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 300 330">

      <circle cx="150" cy="165" r="105"
        fill="#EBC9C4"
        stroke="#7A1F2E"
        stroke-width="6"/>

      <circle cx="150" cy="150" r="44"
        fill="#FFF5E9"/>

      <path d="M60 300c10-60 60-80 90-80s80 20 90 80z"
        fill="#FFF5E9"/>

      <text x="150" y="322"
        font-family="sans-serif"
        font-size="14"
        text-anchor="middle"
        fill="#7A1F2E">
        Photo unavailable
      </text>

    </svg>
  `);

if (img) {
  img.onerror = () => {
    img.onerror = null;
    img.src = PLACEHOLDER;
  };

  img.src = CONFIG.photo;
}

if (CONFIG.cssOutline && sticker) {
  sticker.classList.add("outline");
}

if (!CONFIG.hatOverlay) {
  $("#hat")?.remove();
}


/* ========================================
   TYPEWRITER EFFECT
======================================== */

function typeInto(el, text, speed = 26) {
  if (!el) return;

  el.textContent = text;

  if (reduced) return;

  el.style.minHeight = el.offsetHeight + "px";

  let i = 0;

  el.textContent = "";

  (function t() {
    el.textContent = text.slice(0, ++i);

    if (i < text.length) {
      setTimeout(t, speed);
    }
  })();
}

let typed = false;

const bdayText = CONFIG.birthdayMessage
  .join("\n\n")
  .replace(/\{name\}/g, CONFIG.name);


/* ========================================
   MUSIC PLAYER
======================================== */

const audio = $("#audio");
const player = $("#player");
const bar = $("#pBar");

$("#pTitle").textContent = CONFIG.song.title;
$("#pArtist").textContent = CONFIG.song.artist;

const fmt = s => {
  return isFinite(s)
    ? (s / 60 | 0) + ":" +
      String(s % 60 | 0).padStart(2, "0")
    : "0:00";
};

function setPlaying(p) {
  player.classList.toggle("playing", p);

  $("#pPlay").textContent = p ? "❚❚" : "▶";

  $("#pPlay").setAttribute(
    "aria-label",
    p ? "Pause music" : "Play music"
  );
}

audio.src = CONFIG.song.src;

audio.addEventListener("play", () => {
  setPlaying(true);
});

audio.addEventListener("pause", () => {
  setPlaying(false);
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    bar.value =
      audio.currentTime / audio.duration * 100;
  }

  $("#pCur").textContent = fmt(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  bar.value = 0;
});

bar.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime =
      bar.value / 100 * audio.duration;
  }
});


// Play / Pause

$("#pPlay").addEventListener("click", () => {
  if (!audio.paused) {
    audio.pause();
    return;
  }

  audio.play().catch(error => {
    $("#pTitle").textContent = "Unable to play music";
    $("#pArtist").textContent = "Please check the music file";

    console.error("Audio error:", error);
  });
});


// Music error

audio.addEventListener("error", () => {
  const codes = {
    1: "Playback cancelled",
    2: "Network error",
    3: "File corrupted or unsupported",
    4: "Music file not found"
  };

  const code = audio.error?.code;

  $("#pTitle").textContent =
    "Music error: " + (codes[code] || "Unknown error");

  $("#pArtist").textContent =
    "Check assets/music.mp3";
});


// Mute / Unmute

$("#pMute").addEventListener("click", () => {
  audio.muted = !audio.muted;

  $("#pMute").textContent =
    audio.muted ? "🔇" : "🔊";
});


/* ========================================
   OPENING ENVELOPE
======================================== */

const env = $("#envelope");

env.addEventListener("click", () => {

  if (env.classList.contains("open")) return;

  env.classList.add("open");

  // Music starts from the user's tap.
  audio.play().catch(error => {
    console.log("Music requires manual playback:", error);
  });

  player.classList.add("show");

  $("#dots").classList.add("show");

  setTimeout(() => {

    document.body.classList.remove("locked");

    $("#birthday").scrollIntoView({
      behavior: reduced ? "auto" : "smooth"
    });

  }, reduced ? 100 : 2600);

});


/* ========================================
   SECTION REVEAL & NAVIGATION
======================================== */

const io = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    const section = entry.target;

    $$("#dots button").forEach(button => {
      button.setAttribute(
        "aria-current",
        button.dataset.t === section.id ? "true" : "false"
      );
    });

    if (section.id === "birthday") {

      section.classList.add("in");

      if (!typed) {
        typed = true;

        setTimeout(() => {
          typeInto($("#bdayMsg"), bdayText);
        }, 600);
      }

    }

  });

}, {
  threshold: 0.45
});

$$(".sec").forEach(section => {
  io.observe(section);
});


// Navigation dots

$$("#dots button").forEach(button => {

  button.addEventListener("click", () => {

    const target = document.getElementById(
      button.dataset.t
    );

    target?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth"
    });

  });

});


/* ========================================
   LITTLE NOTES / BOTTLE
======================================== */

const box = $("#notesBox");
const bottle = $("#bottle");

bottle.style.touchAction = "manipulation";

const noteEls = CONFIG.notes.map((note, index) => {

  const button = document.createElement("button");

  button.className = "note";
  button.type = "button";
  button.textContent = note.icon;

  button.style.setProperty(
    "--c",
    CONFIG.paperColors[index % CONFIG.paperColors.length]
  );

  button.setAttribute(
    "aria-label",
    "Open note " + (index + 1)
  );

  button.addEventListener("click", event => {

    event.stopPropagation();

    openNote(index, button);

  });

  box.appendChild(button);

  return button;

});


// Scatter notes

function scatter() {

  const cols = 3;

  const rows = Math.ceil(noteEls.length / cols);

  const slots = shuffle(
    [...Array(cols * rows).keys()]
  );

  noteEls.forEach((element, index) => {

    const slot = slots[index];

    element.style.left =
      (
        (slot % cols + .5) / cols * 100 +
        rand(-2, 2)
      ) + "%";

    element.style.top =
      (
        ((slot / cols | 0) + .5) / rows * 100 +
        rand(-2, 2)
      ) + "%";

    element.style.setProperty(
      "--r",
      rand(-12, 12) + "deg"
    );

  });

}

scatter();


// Shake animation

function shake() {

  bottle.classList.remove("shake");

  void bottle.offsetWidth;

  if (!reduced) {
    bottle.classList.add("shake");
  }

  setTimeout(scatter, 250);

  setTimeout(scatter, 600);

}


// Shake button

$("#shakeBtn").addEventListener("click", shake);


// Tap bottle to shake

bottle.addEventListener("click", event => {

  if (!event.target.closest(".note")) {
    shake();
  }

});


// Keyboard support

bottle.addEventListener("keydown", event => {

  if (event.key === "Enter" || event.key === " ") {

    event.preventDefault();

    shake();

  }

});


/* ========================================
   NOTE MODAL
======================================== */

const modal = $("#modal");

let lastFocus = null;

function openNote(index, button) {

  const note = CONFIG.notes[index];

  lastFocus = button;

  button.classList.add("read");

  $("#mIcon").textContent = note.icon;

  $("#mTitle").textContent =
    note.title || "A little note for you";

  $("#mText").textContent = note.text;

  modal.hidden = false;

  modal.classList.add("show");

  $("#mClose").focus();

}


// Close modal

function closeNote() {

  modal.classList.remove("show");

  modal.hidden = true;

  lastFocus?.focus();

}

$("#mClose").addEventListener("click", closeNote);


// Shake again

$("#mShake").addEventListener("click", () => {

  closeNote();

  bottle.scrollIntoView({
    block: "center",
    behavior: reduced ? "auto" : "smooth"
  });

  shake();

});


// Close when tapping outside

modal.addEventListener("click", event => {

  if (event.target === modal) {
    closeNote();
  }

});


// Escape key

document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    !modal.hidden
  ) {
    closeNote();
  }

});


/* ========================================
   FINAL LETTER
======================================== */

$("#letterCard").innerHTML = CONFIG.letter
  .map((paragraph, index) => {

    return `
      <p style="transition-delay:${index * .6 + 1}s">
        ${paragraph}
      </p>
    `;

  })
  .join("");

$("#madeWith").textContent = CONFIG.footer;


// Open letter button

$("#openLetter").addEventListener("click", function () {

  this.disabled = true;

  $("#envelope2").classList.add("open");

  setTimeout(() => {

    $("#letterWrap").classList.add("show");

    $("#letterCard").classList.add("go");

    setTimeout(() => {

      $("#letterCard").scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "center"
      });

    }, 700);

  }, reduced ? 50 : 1200);


  // Floating hearts

  if (!reduced) {

    for (let i = 0; i < 14; i++) {

      const heart = document.createElement("span");

      heart.textContent = "♥";

      heart.style.cssText = `
        left:${rand(5, 95)}%;
        font-size:${rand(18, 34)}px;
        --d:${rand(5, 9)}s;
        --l:${rand(0, 3)}s;
      `;

      $("#letterHearts").appendChild(heart);

    }

  }

});
