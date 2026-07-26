/* ============================================================
   Face & Slim by Chayapa — script.js
   Vanilla JS, no external libraries. Every block is null-safe:
   if an element is missing, the feature is skipped silently.
   ============================================================ */
(function () {
  'use strict';

  var $  = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* --------------------------------------------------------
     0) LANGUAGE SWITCH (TH / EN)
     - ทุก element ที่มี data-en เก็บคำแปลอังกฤษ; ต้นฉบับไทย
       จะถูกเก็บลง data-th อัตโนมัติในครั้งแรกที่สลับ
     - data-en-aria แปล aria-label
     - จำภาษาที่เลือกไว้ใน localStorage ('fs_lang')
     - ถ้ายังไม่เคยเลือก แต่ browser ตั้งเป็นอังกฤษ จะเปิดเป็น EN
     -------------------------------------------------------- */
  var STORAGE_KEY = 'fs_lang';

  function applyLang(lang) {
    var html = document.documentElement;

    // Text content
    $$('[data-en]').forEach(function (el) {
      if (!el.hasAttribute('data-th')) {
        el.setAttribute('data-th', el.innerHTML); // capture Thai original once
      }
      el.innerHTML = (lang === 'en') ? el.getAttribute('data-en') : el.getAttribute('data-th');
    });

    // aria-label translations
    $$('[data-en-aria]').forEach(function (el) {
      if (!el.hasAttribute('data-th-aria')) {
        el.setAttribute('data-th-aria', el.getAttribute('aria-label') || '');
      }
      el.setAttribute('aria-label', (lang === 'en') ? el.getAttribute('data-en-aria') : el.getAttribute('data-th-aria'));
    });

    // <html lang> + hook for CSS
    html.setAttribute('lang', lang);
    html.setAttribute('data-lang', lang);

    // Toggle button active state
    $$('.lang-switch__btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-set') === lang));
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: ignore */ }
  }

  (function initLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }

    var lang = saved;
    if (lang !== 'th' && lang !== 'en') {
      // No saved choice: default to EN for English browsers, else TH
      var nav = (navigator.language || navigator.userLanguage || 'th').toLowerCase();
      lang = nav.indexOf('en') === 0 ? 'en' : 'th';
    }
    applyLang(lang);

    $$('.lang-switch__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang-set'));
      });
    });
  })();

  /* --------------------------------------------------------
     1) MOBILE NAVIGATION (hamburger toggle)
     -------------------------------------------------------- */
  var navToggle = $('#navToggle');
  var navMenu   = $('#navMenu');

  function isEN() { return document.documentElement.getAttribute('data-lang') === 'en'; }
  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', isEN() ? 'Open menu' : 'เปิดเมนู');
  }
  function openMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', isEN() ? 'Close menu' : 'ปิดเมนู');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.contains('is-open');
      if (isOpen) { closeMenu(); } else { openMenu(); }
    });
  }

  /* --------------------------------------------------------
     2) SMOOTH SCROLL + 5) close mobile menu on link click
     (native CSS smooth-scroll handles motion; here we offset
      for the sticky header and close the menu)
     -------------------------------------------------------- */
  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.getElementById(href.slice(1));
      if (!target) return;

      e.preventDefault();
      closeMenu();

      var header = $('.site-header');
      var offset = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;

      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });

      // move focus for accessibility without a second jump
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* --------------------------------------------------------
     3) FAQ ACCORDION (keyboard-accessible, animated height)
     -------------------------------------------------------- */
  $$('.accordion__btn').forEach(function (btn) {
    var panel = btn.parentElement && btn.parentElement.nextElementSibling;
    if (!panel) return;

    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (expanded) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* --------------------------------------------------------
     4) & 9) BEFORE / AFTER LIGHTBOX (Escape to close)
     -------------------------------------------------------- */
  var lightbox      = $('#lightbox');
  var lbBefore      = $('#lbBefore');
  var lbAfter       = $('#lbAfter');
  var lightboxCap   = $('#lightboxCap');
  var lastFocused   = null;

  function setImg(el, src) {
    if (!el) return;
    if (src) {
      el.style.backgroundImage = 'url("' + src + '")';
    } else {
      el.style.backgroundImage = ''; // fall back to CSS gradient placeholder
    }
  }

  function openLightbox(data) {
    if (!lightbox) return;
    lastFocused = document.activeElement;

    setImg(lbBefore, data.before);
    setImg(lbAfter, data.after);

    if (lightboxCap) {
      var bits = [];
      if (data.caption) bits.push(data.caption);
      var meta = [];
      if (data.area)     meta.push('บริเวณ: ' + data.area);
      if (data.sessions) meta.push('จำนวนครั้ง: ' + data.sessions);
      if (data.duration) meta.push('ระยะเวลา: ' + data.duration);
      if (meta.length) bits.push(meta.join(' · '));
      lightboxCap.textContent = bits.join(' — ');
    }

    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = $('#lightboxClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  $$('.ba-item__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLightbox({
        before:   btn.getAttribute('data-before'),
        after:    btn.getAttribute('data-after'),
        area:     btn.getAttribute('data-area'),
        sessions: btn.getAttribute('data-sessions'),
        duration: btn.getAttribute('data-duration'),
        caption:  btn.getAttribute('data-caption')
      });
    });
  });

  if (lightbox) {
    $$('[data-close]', lightbox).forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });
  }

  /* Global Escape: closes lightbox first, else mobile menu */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' && e.key !== 'Esc') return;
    if (lightbox && !lightbox.hidden) {
      closeLightbox();
    } else if (navMenu && navMenu.classList.contains('is-open')) {
      closeMenu();
      if (navToggle) navToggle.focus();
    }
  });

  /* --------------------------------------------------------
     6) AUTO-UPDATE COPYRIGHT YEAR
     -------------------------------------------------------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* --------------------------------------------------------
     7) BUILD LINE MESSAGE PER PROGRAM
     Any link with [data-line][data-line-message] gets the text
     appended so the LINE chat opens pre-filled. Works with LINE
     OA URLs (?text=) and line.me deep links.
     -------------------------------------------------------- */
  $$('a[data-line][data-line-message]').forEach(function (link) {
    var msg = link.getAttribute('data-line-message');
    if (!msg) return;
    var base = link.getAttribute('href') || '';
    if (!base) return;
    var joiner = base.indexOf('?') === -1 ? '?' : '&';
    // Only append if not already present, so re-runs are safe.
    if (base.indexOf('text=') === -1) {
      link.setAttribute('href', base + joiner + 'text=' + encodeURIComponent(msg));
    }
  });

  /* --------------------------------------------------------
     8) BACK TO TOP button visibility + action
     -------------------------------------------------------- */
  var backBtn = $('#backToTop');
  if (backBtn) {
    var toggleBack = function () {
      if (window.pageYOffset > 600) {
        backBtn.classList.add('is-visible');
      } else {
        backBtn.classList.remove('is-visible');
      }
    };
    window.addEventListener('scroll', toggleBack, { passive: true });
    toggleBack();
    backBtn.addEventListener('click', function () {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

})();
