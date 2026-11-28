// ==UserScript==
// @name         BC Chat Auto-Scroll Fix
// @namespace    Nicole-bc
// @version      1.0
// @description  Scrolls the Bondage Club chat log down when a new message arrives (unless you scrolled up to read)
// @match        https://www.bondageprojects.elementfx.com/*/BondageClub/
// @match https://*.bondageprojects.elementfx.com/R*/*
// @match https://*.bondage-europe.com/R*/*
// @match https://*.bondageeurope.com/R*/*
// @match https://*.bondageprojects.com/R*/*
// @match https://*.bondage-asia.com/club/R*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  if (window.__bcAutoScroll) return; window.__bcAutoScroll = 1;
  'use strict';

  const LOG_ID = 'TextAreaChatLog';
  const THRESHOLD = 80; // px from the bottom that still counts as "at the bottom"

  let observedEl = null;
  let stick = true; // true = user is at the bottom, so follow new messages

  function scrollToEnd(el) {
    el.scrollTop = el.scrollHeight;
  }

  function attach(el) {
    observedEl = el;
    stick = true;

    // Track whether the user scrolled up (stop following) or back down (follow again)
    el.addEventListener('scroll', () => {
      stick = el.scrollHeight - el.scrollTop - el.clientHeight <= THRESHOLD;
    }, { passive: true });

    // Whenever a message is added, move to the bottom if we're following
    new MutationObserver(() => {
      if (stick) requestAnimationFrame(() => scrollToEnd(el));
    }).observe(el, { childList: true, subtree: true });

    scrollToEnd(el);
  }

  // The chat log element is created when you enter a room and removed when you leave,
  // so check regularly for a fresh one.
  setInterval(() => {
    const el = document.getElementById(LOG_ID);
    if (el && el !== observedEl) attach(el);
  }, 500);
})();
