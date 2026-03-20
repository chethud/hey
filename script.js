/* ===== MAP IFRAME: avoid file:// origin error ===== */
window.addEventListener('load', function() {
  var mapFrame = document.getElementById('mapFrame');
  var fallback = document.getElementById('mapFallback');
  if (!mapFrame || !fallback) return;
  var isFile = window.location.protocol === 'file:';
  if (isFile) {
    mapFrame.classList.add('hidden');
    fallback.style.display = 'flex';
  } else {
    var src = mapFrame.getAttribute('data-src');
    if (src) { mapFrame.src = src; }
  }
});

/* ===== LOADER ===== */
window.addEventListener('load', function() {
  var loader = document.getElementById('loader');
  if (loader) setTimeout(function() { loader.classList.add('hidden'); }, 1200);
});

/* ===== HEADER SCROLL ===== */
window.addEventListener('scroll', function() {
  var header = document.getElementById('mainHeader');
  if (header) header.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===== HERO SLIDER ===== */

var slides = document.querySelectorAll('.slide');
var slideIndex = 0;
if (slides.length) {
  setInterval(function() {
    slides[slideIndex].classList.remove('active');
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add('active');
  }, 3000);
}

/* ===== QUOTE SLIDER ===== */
var quotes = document.querySelectorAll('.quote-slide');
var qi = 0;
if (quotes.length) {
  setInterval(function() {
    quotes[qi].classList.remove('active');
    qi = (qi + 1) % quotes.length;
    quotes[qi].classList.add('active');
  }, 5000);
}

/* ===== MOBILE MENU ===== */
function toggleMenu() {
  var nav = document.getElementById('navMenu');
  var overlay = document.getElementById('navOverlay');
  if (!nav) return;
  var isOpen = nav.classList.toggle('open');
  if (overlay) overlay.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}
function closeMenu() {
  var nav = document.getElementById('navMenu');
  if (nav) nav.classList.remove('open');
  var overlay = document.getElementById('navOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== DARK MODE ===== */
function toggleDark() {
  document.body.classList.toggle('dark');
}

/* ===== GALLERY FILTER ===== */
function filterGallery(cat, btn) {
  document.querySelectorAll('.filter-bar button').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  var pill = document.getElementById('filterPill');
  if (pill) {
    pill.style.left = btn.offsetLeft + 'px';
    pill.style.width = btn.offsetWidth + 'px';
  }
  document.querySelectorAll('.gallery-item-wrap').forEach(function(item) {
    if (cat === 'all' || item.classList.contains(cat)) {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    }
  });
}

window.addEventListener('load', function() {
  var active = document.querySelector('.filter-bar button.active');
  var pill = document.getElementById('filterPill');
  if (active && pill) {
    pill.style.left = active.offsetLeft + 'px';
    pill.style.width = active.offsetWidth + 'px';
  }
});

/* ===== LIGHTBOX ===== */
function openLightbox(src) {
  var img = document.getElementById('lightboxImg');
  var lb = document.getElementById('lightbox');
  if (img) img.src = src;
  if (lb) lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  var lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
}
var lightboxEl = document.getElementById('lightbox');
if (lightboxEl) {
  lightboxEl.addEventListener('click', function(e) {
    if (e.target === this) closeLightbox();
  });
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
});

/* ===== BOOKING ===== */
function bookTable(e) {
  e.preventDefault();
  var form = e.target;
  var btn = form && form.querySelector('button[type=submit]');
  if (!btn) return;
  btn.textContent = '✓ Table Reserved!';
  btn.style.background = '#5a8a5a';
  setTimeout(function() {
    btn.textContent = 'Confirm Reservation →';
    btn.style.background = '';
    if (form) form.reset();
  }, 3000);
}

/* ===== SCROLL REVEAL ===== */
var revealEls = document.querySelectorAll('.reveal');
if (revealEls.length && typeof IntersectionObserver !== 'undefined') {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  revealEls.forEach(function(el) { observer.observe(el); });
}