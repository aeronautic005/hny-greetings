// ============================================================
//  INTERACTIVE SCRIPT FOR FIO'S HAPPY NEW YEAR 2027 WEBSITE
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  initFloatingCharms();
  initIntroEnvelope();
  initCountdown();
  renderGallery("all");
  renderMonthFilters();
  renderLetter();
  renderBonusRibbons();
  renderWishes();
  initHugCounter();
  initLightbox();
  initScrollReveal();
});

/* ============================================================
   1. FLOATING KAWAII CHARMS
   ============================================================ */
function initFloatingCharms() {
  const container = document.getElementById("floating-charms");
  const count = 12;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = i % 2 === 0 ? "charm charm-heart" : "charm charm-dot";
    el.style.left = `${4 + Math.random() * 92}%`;
    el.style.animationDuration = `${15 + Math.random() * 14}s`;
    el.style.animationDelay = `${-Math.random() * 22}s`;
    container.appendChild(el);
  }
}

/* ============================================================
   2. INTRO ENVELOPE OVERLAY
   ============================================================ */
function initIntroEnvelope() {
  const overlay = document.getElementById("intro-overlay");
  const openBtn = document.getElementById("open-surprise-btn");
  const envelopeBox = document.getElementById("open-envelope-btn");

  document.body.classList.add("no-scroll");

  const openSurprise = () => {
    if (overlay.classList.contains("opening")) return;
    overlay.classList.add("opening");
    document.body.classList.remove("no-scroll");

    // Trigger joyful opening fireworks burst!
    launchFireworksShow(5);

    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 680);
  };

  openBtn.addEventListener("click", openSurprise);
  envelopeBox.addEventListener("click", openSurprise);
  envelopeBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSurprise();
    }
  });
}

/* ============================================================
   3. LIVE COUNTDOWN TO 2027
   ============================================================ */
function initCountdown() {
  const targetTime = new Date(SITE_DATA.newYearTarget).getTime();
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");
  const gridEl = document.getElementById("countdown-grid");
  const labelEl = document.getElementById("countdown-label");
  const bannerEl = document.getElementById("celebration-banner");

  let celebrated = false;

  const update = () => {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      gridEl.classList.add("hidden");
      labelEl.textContent = "Welcome to our brand new year!";
      bannerEl.classList.remove("hidden");
      if (!celebrated) {
        celebrated = true;
        launchFireworksShow(9);
      }
      return;
    }

    const totalHours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    hoursEl.textContent = String(totalHours).padStart(2, "0");
    minsEl.textContent = String(minutes).padStart(2, "0");
    secsEl.textContent = String(seconds).padStart(2, "0");
  };

  update();
  setInterval(update, 1000);

  document.getElementById("hero-fireworks-btn").addEventListener("click", () => {
    launchFireworksShow(5);
  });
  document.getElementById("nav-fireworks-btn").addEventListener("click", () => {
    launchFireworksShow(3);
  });
}

/* ============================================================
   4. MONTH-BY-MONTH MEMORY GALLERY
   ============================================================ */
let flatPhotos = [];

function buildFlatPhotos() {
  flatPhotos = [];
  SITE_DATA.months.forEach((month) => {
    month.photos.forEach((photo, idx) => {
      flatPhotos.push({
        ...photo,
        monthId: month.id,
        monthName: month.name,
        monthEmoji: month.emoji,
        photoNumber: idx + 1
      });
    });
  });

  if (Array.isArray(SITE_DATA.bonusPhotos)) {
    SITE_DATA.bonusPhotos.forEach((photo, idx) => {
      flatPhotos.push({
        ...photo,
        date: photo.date || "2026 Bonus Memory",
        monthId: "bonus",
        monthName: "More of Us",
        monthEmoji: "💖",
        photoNumber: idx + 1
      });
    });
  }
}

function renderMonthFilters() {
  const filtersEl = document.getElementById("month-filters");
  filtersEl.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.className = "month-tab active";
  allBtn.textContent = "All 2026";
  allBtn.dataset.month = "all";
  filtersEl.appendChild(allBtn);

  SITE_DATA.months.forEach((month) => {
    const btn = document.createElement("button");
    btn.className = "month-tab";
    btn.textContent = month.name.slice(0, 3);
    btn.dataset.month = month.id;
    filtersEl.appendChild(btn);
  });

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".month-tab");
    if (!btn) return;

    filtersEl.querySelectorAll(".month-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.month);
  });
}

function renderGallery(filterMonth) {
  buildFlatPhotos();
  const container = document.getElementById("months-container");
  container.innerHTML = "";

  const monthsToShow =
    filterMonth === "all"
      ? SITE_DATA.months
      : SITE_DATA.months.filter((m) => m.id === filterMonth);

  monthsToShow.forEach((month) => {
    const block = document.createElement("div");
    block.className = "month-block";

    const monthIndex = SITE_DATA.months.findIndex((m) => m.id === month.id) + 1;
    const monthNum = String(monthIndex).padStart(2, "0");
    const countText =
      month.photos.length === 1 ? "1 memory" : `${month.photos.length} memories`;

    block.innerHTML = `
      <div class="month-block-header">
        <div class="month-title-group">
          <div class="month-emoji-badge" aria-hidden="true">${monthNum}</div>
          <div>
            <h3 class="month-name">${month.name} 2026</h3>
            <p class="month-subtitle">${month.subtitle}</p>
          </div>
        </div>
        <span class="month-count-pill">${countText}</span>
      </div>
      <div class="polaroid-grid"></div>
    `;

    const grid = block.querySelector(".polaroid-grid");

    month.photos.forEach((photo, idx) => {
      const globalIndex = flatPhotos.findIndex(
        (p) => p.monthId === month.id && p.photoNumber === idx + 1
      );

      const tilts = [-1.8, 1.4, -1.1, 1.8, -0.8, 1.1];
      const tilt = tilts[(idx + month.name.length) % tilts.length];

      const card = document.createElement("div");
      card.className = "polaroid-card";
      card.style.setProperty("--tilt", `${tilt}deg`);
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open ${month.name} photo: ${photo.caption}`);

      const fitClass = photo.fit === "contain" ? ' class="fit-contain"' : "";
      const mediaHTML = photo.src
        ? `<img src="${photo.src}" alt="${escapeHTML(photo.caption)}"${fitClass} loading="lazy" />`
        : `
          <div class="photo-placeholder">
            <span class="ph-bow">🎀</span>
            <span class="ph-title">${month.name} Memory #${idx + 1}</span>
            <span class="ph-sub">Ready for your cute photo!</span>
          </div>
        `;

      card.innerHTML = `
        <div class="polaroid-tape" aria-hidden="true"></div>
        <div class="polaroid-frame">${mediaHTML}</div>
        <div class="polaroid-caption-wrap">
          <p class="polaroid-caption">${escapeHTML(photo.caption)}</p>
          ${photo.date ? `<span class="polaroid-date">${escapeHTML(photo.date)}</span>` : ""}
        </div>
      `;

      const openThis = () => openLightbox(globalIndex);
      card.addEventListener("click", openThis);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openThis();
        }
      });

      grid.appendChild(card);
    });

    container.appendChild(block);
  });
}

/* ============================================================
   5. HEARTFELT LETTER
   ============================================================ */
function renderLetter() {
  const bodyEl = document.getElementById("letter-body");
  const signOffEl = document.getElementById("letter-signoff");
  const signatureEl = document.getElementById("letter-signature");

  bodyEl.innerHTML = "";

  const salutation = document.createElement("p");
  salutation.className = "letter-salutation";
  salutation.textContent = SITE_DATA.letter.salutation;
  bodyEl.appendChild(salutation);

  SITE_DATA.letter.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    bodyEl.appendChild(p);
  });

  signOffEl.textContent = SITE_DATA.letter.signOff;
  signatureEl.textContent = SITE_DATA.letter.signature;
}

/* ============================================================
   5B. BONUS MEMORIES RIBBONS AROUND THE LETTER
   ============================================================ */
function renderBonusRibbons() {
  const photos = SITE_DATA.bonusPhotos || [];
  if (!photos.length) return;

  const topTrack = document.getElementById("bonus-ribbon-top");
  const bottomTrack = document.getElementById("bonus-ribbon-bottom");
  if (!topTrack || !bottomTrack) return;

  const mid = Math.ceil(photos.length / 2);
  const topPhotos = photos.slice(0, mid);
  const bottomPhotos = photos.slice(mid);

  const buildCards = (list, offset) => {
    const tilts = [-2.5, 2.2, -1.8, 2.6, -2.1, 1.7, -1.4];
    // Duplicate list once so CSS infinite marquee loops seamlessly
    const doubled = [...list, ...list];
    return doubled.map((photo, i) => {
      const realIdx = offset + (i % list.length);
      const globalIndex = flatPhotos.findIndex(
        (p) => p.monthId === "bonus" && p.photoNumber === realIdx + 1
      );

      const card = document.createElement("div");
      card.className = "mini-polaroid";
      card.style.setProperty("--tilt", `${tilts[i % tilts.length]}deg`);
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open bonus memory: ${photo.caption}`);
      card.innerHTML = `
        <div class="mini-polaroid-tape" aria-hidden="true"></div>
        <div class="mini-polaroid-frame">
          <img src="${photo.src}" alt="${escapeHTML(photo.caption)}" loading="lazy" />
        </div>
        <p class="mini-polaroid-caption">${escapeHTML(photo.caption)}</p>
      `;

      const openThis = () => openLightbox(globalIndex);
      card.addEventListener("click", openThis);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openThis();
        }
      });

      return card;
    });
  };

  topTrack.innerHTML = "";
  bottomTrack.innerHTML = "";
  buildCards(topPhotos, 0).forEach((el) => topTrack.appendChild(el));
  buildCards(bottomPhotos, mid).forEach((el) => bottomTrack.appendChild(el));
}

/* ============================================================
   6. 2027 WISHES FLIP CARDS
   ============================================================ */
function renderWishes() {
  const grid = document.getElementById("wishes-grid");
  grid.innerHTML = "";

  SITE_DATA.wishes.forEach((wish, idx) => {
    const card = document.createElement("div");
    card.className = "wish-card reveal";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", "false");

    card.innerHTML = `
      <div class="wish-card-inner">
        <div class="wish-face wish-front">
          <div class="wish-bow-badge" aria-hidden="true">
            <svg viewBox="0 0 80 50" class="wish-bow-svg">
              <ellipse cx="22" cy="25" rx="18" ry="14" fill="#ff3b6b" stroke="#5c2d42" stroke-width="4" />
              <ellipse cx="58" cy="25" rx="18" ry="14" fill="#ff3b6b" stroke="#5c2d42" stroke-width="4" />
              <circle cx="40" cy="25" r="10" fill="#ff6b95" stroke="#5c2d42" stroke-width="4" />
            </svg>
          </div>
          <h3 class="wish-front-title">${escapeHTML(wish.frontTitle)}</h3>
          <span class="wish-tap-hint">Tap to reveal</span>
        </div>
        <div class="wish-face wish-back">
          <h3 class="wish-back-title">${escapeHTML(wish.backTitle)}</h3>
          <p class="wish-back-text">${escapeHTML(wish.backText)}</p>
        </div>
      </div>
    `;

    const toggleFlip = () => {
      const isFlipped = card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", String(isFlipped));
      if (isFlipped) {
        spawnBurst(
          card.getBoundingClientRect().left + card.offsetWidth / 2,
          card.getBoundingClientRect().top + card.offsetHeight / 2,
          18
        );
      }
    };

    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });

    grid.appendChild(card);
  });
}

/* ============================================================
   7. VIRTUAL HUG & KISS COUNTER
   ============================================================ */
function initHugCounter() {
  const btn = document.getElementById("send-hug-btn");
  const countEl = document.getElementById("hug-count");
  const msgEl = document.getElementById("hug-message");

  const sweetMessages = [
    "Sending the biggest New Year hug to my bebe! 🎀",
    "1,000 kisses for Fio! 💋✨",
    "Happy 2027, baby! I love you so much! 💖",
    "Forever my favorite person in the whole world 🌸",
    "Extra tight cuddle delivered to Fio! 🧸💕",
    "You make my whole heart smile, bebe! ✨"
  ];

  let count = 0;

  btn.addEventListener("click", (e) => {
    count += 1;
    countEl.textContent = count;
    msgEl.textContent = sweetMessages[(count - 1) % sweetMessages.length];
    launchFireworksShow(3);

    const rect = btn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
  });
}

/* ============================================================
   8. LIGHTBOX PHOTO VIEWER
   ============================================================ */
let currentPhotoIndex = 0;

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const backdrop = document.getElementById("lightbox-backdrop");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  const close = () => {
    lightbox.classList.add("hidden");
    document.body.classList.remove("no-scroll");
  };

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);

  prevBtn.addEventListener("click", () => {
    currentPhotoIndex = (currentPhotoIndex - 1 + flatPhotos.length) % flatPhotos.length;
    updateLightboxContent();
  });

  nextBtn.addEventListener("click", () => {
    currentPhotoIndex = (currentPhotoIndex + 1) % flatPhotos.length;
    updateLightboxContent();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
  });
}

function openLightbox(index) {
  if (!flatPhotos.length) return;
  currentPhotoIndex = index;
  updateLightboxContent();
  document.getElementById("lightbox").classList.remove("hidden");
  document.body.classList.add("no-scroll");
}

function updateLightboxContent() {
  const item = flatPhotos[currentPhotoIndex];
  if (!item) return;

  const mediaEl = document.getElementById("lightbox-media");
  const monthEl = document.getElementById("lightbox-month");
  const dateEl = document.getElementById("lightbox-date");
  const captionEl = document.getElementById("lightbox-caption");

  if (item.src) {
    mediaEl.innerHTML = `<img src="${item.src}" alt="${escapeHTML(item.caption)}" />`;
  } else {
    mediaEl.innerHTML = `
      <div class="photo-placeholder">
        <span class="ph-bow">🎀</span>
        <span class="ph-title">${item.monthName} Memory #${item.photoNumber}</span>
        <span class="ph-sub">Ready for your cute photo!</span>
      </div>
    `;
  }

  monthEl.textContent = item.monthId === "bonus" ? "More of Us" : `${item.monthName} 2026`;
  dateEl.textContent = item.date || "";
  captionEl.textContent = item.caption;
}

/* ============================================================
   9. PINK & GOLD FIREWORKS / HEART CONFETTI ENGINE
   ============================================================ */
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animFrameId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const FX_COLORS = ["#ff3b6b", "#ff7aa8", "#ffb3d2", "#ffd447", "#ffffff", "#ff5c93"];

function spawnBurst(x, y, count = 34) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const speed = 2.2 + Math.random() * 5.2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size: 3.5 + Math.random() * 4.5,
      color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
      alpha: 1,
      decay: 0.014 + Math.random() * 0.012,
      isHeart: Math.random() < 0.38
    });
  }
  if (!animFrameId) {
    animFrameId = requestAnimationFrame(animateParticles);
  }
}

function launchFireworksShow(bursts = 4) {
  for (let i = 0; i < bursts; i++) {
    setTimeout(() => {
      const x = window.innerWidth * (0.15 + Math.random() * 0.7);
      const y = window.innerHeight * (0.15 + Math.random() * 0.42);
      spawnBurst(x, y, 36);
    }, i * 260);
  }
}

function drawHeart(c, x, y, size) {
  c.beginPath();
  c.moveTo(x, y + size * 0.3);
  c.bezierCurveTo(x, y, x - size, y, x - size, y + size * 0.6);
  c.bezierCurveTo(x - size, y + size * 1.1, x, y + size * 1.45, x, y + size * 1.7);
  c.bezierCurveTo(x, y + size * 1.45, x + size, y + size * 1.1, x + size, y + size * 0.6);
  c.bezierCurveTo(x + size, y, x, y, x, y + size * 0.3);
  c.fill();
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter((p) => p.alpha > 0.02);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.08; // gentle gravity
    p.vx *= 0.985;
    p.alpha -= p.decay;

    ctx.save();
    ctx.globalAlpha = Math.max(p.alpha, 0);
    ctx.fillStyle = p.color;

    if (p.isHeart) {
      drawHeart(ctx, p.x, p.y, p.size * 0.9);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  if (particles.length > 0) {
    animFrameId = requestAnimationFrame(animateParticles);
  } else {
    animFrameId = null;
  }
}

/* ============================================================
   10. SCROLL REVEAL & UTILITIES
   ============================================================ */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
