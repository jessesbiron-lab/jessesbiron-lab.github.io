var PHOTOS = [
  { src: "images/parthenon.jpg",      title: "The Parthenon in full sun",        meta: "Acropolis, Athens, Greece · October 2024",        alt: "The Parthenon on the Acropolis in Athens, photographed from below against a bright blue sky with a sun star" },
  { src: "images/meteora.jpg",        title: "Meteora",                          meta: "Meteora, Greece · October 2024",                  alt: "Monasteries perched on towering rock pillars above a green valley in Meteora, Greece" },
  { src: "images/corinth-canal.jpg",  title: "Down the Corinth Canal",           meta: "Corinth, Greece · October 2024",                  alt: "Looking straight down the steep rock walls of the Corinth Canal from the bridge, the waterway narrowing into the distance" },
  { src: "images/mykonos-windmills.jpg",        title: "Windmills of Mykonos",             meta: "Mykonos, Greece · October 2024",                  alt: "The white windmills of Mykonos silhouetted against a warm sunset sky over the Aegean" },
  { src: "images/santorini-caldera.jpg",      title: "Santorini caldera",                meta: "Santorini, Greece · October 2024",                alt: "White rooftops and terraces of Santorini overlooking the deep blue caldera of the Aegean Sea" },
  { src: "images/space-shuttle-atlantis.jpg",       title: "Space Shuttle Atlantis",           meta: "Kennedy Space Center, Florida · October 2021",    alt: "Space Shuttle Atlantis on display at Kennedy Space Center, dramatically lit in blue with its payload bay doors open" },
  { src: "images/laser-fans.jpg",    title: "Laser fans over a dark stage",     meta: "Concert, Maryland · December 2021",               alt: "Bright green laser beams fanning out over a dark concert stage" },
  { src: "images/morning-watch.jpg",title: "Morning watch",                    meta: "Indialantic, Florida · September 2026",           alt: "A red lifeguard tower standing on an empty beach in soft morning light in Indialantic, Florida" },
  { src: "images/storm-light.jpg",    title: "Storm light over the ocean",       meta: "Indialantic, Florida · September 2026",           alt: "Dramatic storm light breaking through clouds over the Atlantic Ocean at Indialantic, Florida" },
  { src: "images/leonard-profile.jpg",        title: "Leonard, in profile",              meta: "West Melbourne, Florida · March 2023",            alt: "Leonard, an orange cat, in profile, lit by warm window light" }
];

var gallery = document.getElementById("gallery");
PHOTOS.forEach(function (p, i) {
  var fig = document.createElement("figure");
  fig.className = "shot";
  var btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "View photo: " + p.title);
  var img = document.createElement("img");
  img.src = p.src;
  img.alt = p.alt;
  img.loading = i < 3 ? "eager" : "lazy";
  btn.appendChild(img);
  btn.addEventListener("click", function () { openLightbox(i); });
  var cap = document.createElement("figcaption");
  var t = document.createElement("span"); t.className = "t"; t.textContent = p.title;
  var m = document.createElement("span"); m.className = "m"; m.textContent = p.meta;
  cap.appendChild(t); cap.appendChild(m);
  fig.appendChild(btn);
  fig.appendChild(cap);
  gallery.appendChild(fig);
});

var lightbox = document.getElementById("lightbox");
var lbImg = document.getElementById("lbImg");
var lbTitle = document.getElementById("lbTitle");
var lbMeta = document.getElementById("lbMeta");
var lbCount = document.getElementById("lbCount");
var lbClose = document.getElementById("lbClose");
var current = 0;
var lastFocus = null;

function render() {
  var p = PHOTOS[current];
  lbImg.src = p.src;
  lbImg.alt = p.alt;
  lbTitle.textContent = p.title;
  lbMeta.textContent = p.meta;
  lbCount.textContent = (current + 1) + " / " + PHOTOS.length;
}
function openLightbox(i) {
  current = i;
  lastFocus = document.activeElement;
  render();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
  lbClose.focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
function step(d) {
  current = (current + d + PHOTOS.length) % PHOTOS.length;
  render();
}
lbClose.addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", function () { step(-1); });
document.getElementById("lbNext").addEventListener("click", function () { step(1); });
lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox || e.target.classList.contains("lb-stage")) closeLightbox();
});
document.addEventListener("keydown", function (e) {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft") step(-1);
  else if (e.key === "ArrowRight") step(1);
});
var touchX = null;
lightbox.addEventListener("touchstart", function (e) {
  touchX = e.changedTouches[0].clientX;
}, { passive: true });
lightbox.addEventListener("touchend", function (e) {
  if (touchX === null) return;
  var dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
  touchX = null;
}, { passive: true });
