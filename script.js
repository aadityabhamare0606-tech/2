"use strict";

const ART = "assets/";
const celebration = {
  maps: "https://maps.app.goo.gl/KvTUtwwviwki1ni69",
};
const events = [
  {
    name: "Baraat",
    date: "Wed, 3 Feb 2027",
    time: "4:00 PM",
    iso: "20270203T160000",
    image: "images/baraat.webp?v=20261203-2136",
    text: "Join the joyful procession as we begin the day's celebrations.",
    venue: "Mastiff Select Riveria",
    address: "Igatpuri, Nashik",
  },
  {
    name: "Varmala",
    date: "Wed, 3 Feb 2027",
    time: "5:30 PM",
    iso: "20270203T173000",
    image: "images/varmala.webp",
    text: "Share a cherished moment as Apurva and Jay exchange garlands.",
    venue: "Mastiff Select Riveria",
    address: "Igatpuri, Nashik",
  },
  {
    name: "Reception",
    date: "Wed, 3 Feb 2027",
    time: "6:00 PM onwards",
    iso: "20270203T180000",
    image: "images/reception.webp",
    text: "Celebrate the newlyweds with an evening of warmth, joy, and togetherness.",
    venue: "Mastiff Select Riveria",
    address: "Igatpuri, Nashik",
  },
];

document.querySelector("#lamp-field").innerHTML = [
  { left: "9%", size: 72, delay: "0.8s", duration: "24s", drift: "-40px" },
  { left: "34%", size: 58, delay: "4s", duration: "18s", drift: "12px" },
  { left: "62%", size: 84, delay: "1.4s", duration: "22s", drift: "-18px" },
  { left: "88%", size: 64, delay: "6s", duration: "20s", drift: "-30px" },
  { left: "18%", size: 48, delay: "9s", duration: "16s", drift: "20px" },
]
  .map(
    (lamp) =>
      `<img src="${ART}lamp-208cb5.svg" alt="" style="left:${lamp.left};width:${lamp.size}px;height:${lamp.size}px;animation-delay:${lamp.delay};animation-duration:${lamp.duration};--drift:${lamp.drift}">`,
  )
  .join("");

for (const [containerId, count, topFactor, leftFactor, delayFactor] of [
  ["hero-sparkles", 18, 37, 53, 0.35],
]) {
  const container = document.getElementById(containerId);
  for (let index = 0; index < count; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.style.top = `${(index * topFactor) % 96}%`;
    sparkle.style.left = `${(index * leftFactor) % 96}%`;
    sparkle.style.animationDelay = `${(index % 6) * delayFactor}s`;
    container.append(sparkle);
  }
}

const cover = document.querySelector("#cover");
const coverVideo = document.querySelector("#cover-video");
const coverSkip = document.querySelector("#cover-skip");
const backgroundMusic = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");
const musicStatus = document.querySelector("#music-status");
backgroundMusic.volume = 0.8;
function updateMusicButton() {
  const isPlaying = !backgroundMusic.paused;
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", `${isPlaying ? "Pause" : "Play"} background music`);
}
backgroundMusic.addEventListener("play", updateMusicButton);
backgroundMusic.addEventListener("pause", updateMusicButton);
backgroundMusic.addEventListener("error", () => {
  musicStatus.textContent = "The music file could not be loaded.";
  musicStatus.hidden = false;
});
async function startBackgroundMusic() {
  musicStatus.hidden = true;
  try {
    await backgroundMusic.play();
  } catch (error) {
    console.error("Unable to start background music.", error);
    musicStatus.textContent = backgroundMusic.error
      ? "The music file could not be loaded."
      : "Music could not start automatically. Tap Play to start it.";
    musicStatus.hidden = false;
  }
}
musicToggle.addEventListener("click", async () => {
  if (!backgroundMusic.paused) {
    backgroundMusic.pause();
    return;
  }
  musicToggle.disabled = true;
  try {
    await startBackgroundMusic();
  } finally {
    musicToggle.disabled = false;
  }
});
let coverClosed = false;
const closeCover = () => {
  if (coverClosed) return;
  coverClosed = true;
  coverVideo.pause();
  cover.remove();
  document.body.style.overflow = "";
  document.querySelector("#invitation").focus({ preventScroll: true });
  void startBackgroundMusic();
};
document.body.style.overflow = "hidden";
cover.addEventListener("click", (event) => {
  if (coverSkip.contains(event.target) || !coverSkip.hidden) return;
  coverVideo.classList.add("is-playing");
  cover.querySelector(":scope > img").classList.add("is-hidden");
  document.querySelector("#cover-open").hidden = true;
  coverSkip.hidden = false;
  coverVideo.muted = false;
  coverVideo.volume = 0.75;
  coverVideo.play().catch(closeCover);
});
coverSkip.addEventListener("click", closeCover);
coverVideo.addEventListener("ended", closeCover);
coverVideo.addEventListener("error", () => {
  if (!document.querySelector("#cover-skip").hidden) closeCover();
});

function downloadCalendar(item) {
  const content = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `UID:${item.iso}-apurva-jay`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z")}`,
    `DTSTART;TZID=Asia/Kolkata:${item.iso}`,
    `SUMMARY:Apurva and Jay - ${item.name}`,
    `LOCATION:${item.venue}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([content], { type: "text/calendar" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${item.name}.ics`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
document.querySelector("#arch-list").innerHTML = events
  .map(
    (item, index) => `
      <article class="${index % 2 ? "arch-card reverse" : "arch-card"}">
        <img class="corner top" src="${ART}Blush-Floral.webp" alt="">
        <img class="corner bottom" src="${ART}Blush-Floral.webp" alt="">
        <div class="arch-media"><img class="motion-image" src="${item.image}" alt="${item.name} celebration" loading="lazy" decoding="async"></div>
        <div class="arch-copy">
          <p class="arch-kicker">Wedding Day Moment · 0${index + 1}</p>
          <h3>${item.name}</h3>
          <p class="arch-note">${item.text}</p>
          <ul class="arch-meta" aria-label="Event details">
            <li><svg class="arch-icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M16 2v4M8 2v4M3 9h18"></path></svg><span>${item.date}</span></li>
            <li><svg class="arch-icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg><span>${item.time}</span></li>
            <li><svg class="arch-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg><span>${item.venue}, ${item.address}</span></li>
          </ul>
          <div class="arch-actions">
            <a href="${celebration.maps}" target="_blank" rel="noreferrer"><svg class="arch-action-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>Get Directions</a>
            <button type="button" data-calendar-index="${index}"><svg class="arch-action-icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M16 2v4M8 2v4M3 9h18"></path></svg>Add to Calendar</button>
          </div>
        </div>
      </article>`,
  )
  .join("");
document.querySelector("#arch-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-calendar-index]");
  if (button) downloadCalendar(events[Number(button.dataset.calendarIndex)]);
});

const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (motionAllowed) document.documentElement.classList.add("has-motion");

document.querySelectorAll(".motion-image").forEach((image) => {
  const markImageReady = () => image.classList.add("is-image-ready");
  if (image.complete) {
    window.requestAnimationFrame(markImageReady);
    return;
  }
  image.addEventListener("load", markImageReady, { once: true });
  image.addEventListener("error", markImageReady, { once: true });
});

if ("IntersectionObserver" in window && motionAllowed) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px 14% 0px", threshold: 0.01 },
  );
  const revealGroups = [
    ".joy-quote-inner",
    ".couple-story-card",
    ".arch-card",
    ".venue-card",
    ".love-footer",
  ];
  revealGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 35}ms`);
      revealObserver.observe(element);
    });
  });
}
