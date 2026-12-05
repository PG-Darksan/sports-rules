/* ==========================================================================
   Global Visitor Counter (来客数カウンター)
   Uses Abacus API (https://abacus.jasoncameron.dev) with JST daily bucket,
   per-session deduplication, smooth count-up animation, and offline fallback.
   ========================================================================== */
(function (global) {
  "use strict";

  const API_BASE = "https://abacus.jasoncameron.dev";
  const NAMESPACE = "pg-darksan.github.io";
  const TOTAL_KEY = "sports-rules-total";

  const SESSION_COUNTED_KEY = "sporuru.visitor.sessionCounted.v1";
  const LOCAL_PERSONAL_KEY = "sporuru.visitor.personalCount.v1";
  const LOCAL_CACHE_TOTAL_KEY = "sporuru.visitor.cachedTotal.v1";
  const LOCAL_CACHE_TODAY_KEY = "sporuru.visitor.cachedToday.v1";

  function getJstDateKey() {
    try {
      const fmt = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Asia/Tokyo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      });
      return "sports-rules-d-" + fmt.format(new Date());
    } catch (_) {
      const now = new Date(Date.now() + 9 * 60 * 60 * 1000);
      return "sports-rules-d-" + now.toISOString().slice(0, 10);
    }
  }

  function safeStorageGet(store, key) {
    try {
      return store.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(store, key, val) {
    try {
      store.setItem(key, String(val));
    } catch (_) {}
  }

  function formatCount(n) {
    if (!Number.isFinite(n) || n < 0) return "---";
    return Math.floor(n).toLocaleString("ja-JP");
  }

  function animateNumber(el, target) {
    if (!el || !Number.isFinite(target)) return;
    const duration = 620;
    const startVal = Math.max(0, Math.floor(target * 0.72));
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = formatCount(current);
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = formatCount(target);
      }
    }
    requestAnimationFrame(step);
  }

  async function fetchAbacus(mode, key) {
    const controller = new AbortController();
    const timer = setTimeout(function () {
      controller.abort();
    }, 6500);

    try {
      const url = API_BASE + "/" + mode + "/" + NAMESPACE + "/" + key;
      const res = await fetch(url, {
        method: "GET",
        mode: "cors",
        cache: "no-store",
        signal: controller.signal
      });
      if (res.status === 404 && mode === "get") {
        // Key doesn't exist yet; initialize it via hit
        return await fetchAbacus("hit", key);
      }
      if (!res.ok) {
        throw new Error("HTTP " + res.status);
      }
      const data = await res.json();
      if (typeof data.value !== "number") {
        throw new Error("Invalid counter payload");
      }
      return data.value;
    } finally {
      clearTimeout(timer);
    }
  }

  async function initVisitorCounter() {
    const headerTotalEl = document.getElementById("header-visitor-total");
    const heroTotalEl = document.getElementById("hero-visitor-total");
    const footerTotalEl = document.getElementById("footer-visitor-total");
    const footerTodayEl = document.getElementById("footer-visitor-today");
    const footerPersonalEl = document.getElementById("footer-visitor-personal");
    const statusEl = document.getElementById("visitor-status-pill");

    const alreadyCounted = safeStorageGet(sessionStorage, SESSION_COUNTED_KEY) === "1";

    // Personal browser visit count (increments once per session)
    let personalVisits = parseInt(safeStorageGet(localStorage, LOCAL_PERSONAL_KEY) || "0", 10);
    if (!Number.isFinite(personalVisits) || personalVisits < 0) personalVisits = 0;
    if (!alreadyCounted) {
      personalVisits += 1;
      safeStorageSet(localStorage, LOCAL_PERSONAL_KEY, personalVisits);
    }
    if (footerPersonalEl) {
      footerPersonalEl.textContent = formatCount(Math.max(1, personalVisits));
    }

    const todayKey = getJstDateKey();
    const mode = alreadyCounted ? "get" : "hit";

    try {
      const results = await Promise.all([
        fetchAbacus(mode, TOTAL_KEY),
        fetchAbacus(mode, todayKey)
      ]);
      const totalVal = results[0];
      const todayVal = results[1];

      safeStorageSet(sessionStorage, SESSION_COUNTED_KEY, "1");
      safeStorageSet(localStorage, LOCAL_CACHE_TOTAL_KEY, totalVal);
      safeStorageSet(
        localStorage,
        LOCAL_CACHE_TODAY_KEY,
        JSON.stringify({ day: todayKey, value: todayVal })
      );

      animateNumber(headerTotalEl, totalVal);
      animateNumber(heroTotalEl, totalVal);
      animateNumber(footerTotalEl, totalVal);
      animateNumber(footerTodayEl, todayVal);

      if (statusEl) {
        statusEl.textContent = "● LIVE 集計中";
      }
    } catch (_) {
      // Graceful fallback when offline or blocked by strict privacy extensions
      safeStorageSet(sessionStorage, SESSION_COUNTED_KEY, "1");
      let cachedTotal = parseInt(safeStorageGet(localStorage, LOCAL_CACHE_TOTAL_KEY) || "0", 10);
      if (!Number.isFinite(cachedTotal) || cachedTotal < personalVisits) {
        cachedTotal = Math.max(1, personalVisits);
      } else if (!alreadyCounted) {
        cachedTotal += 1;
      }
      safeStorageSet(localStorage, LOCAL_CACHE_TOTAL_KEY, cachedTotal);

      let cachedToday = 1;
      try {
        const parsed = JSON.parse(safeStorageGet(localStorage, LOCAL_CACHE_TODAY_KEY) || "{}");
        if (parsed.day === todayKey && Number.isFinite(parsed.value)) {
          cachedToday = alreadyCounted ? parsed.value : parsed.value + 1;
        }
      } catch (_) {}
      safeStorageSet(
        localStorage,
        LOCAL_CACHE_TODAY_KEY,
        JSON.stringify({ day: todayKey, value: cachedToday })
      );

      if (headerTotalEl) headerTotalEl.textContent = formatCount(cachedTotal);
      if (heroTotalEl) heroTotalEl.textContent = formatCount(cachedTotal);
      if (footerTotalEl) footerTotalEl.textContent = formatCount(cachedTotal);
      if (footerTodayEl) footerTodayEl.textContent = formatCount(cachedToday);

      if (statusEl) {
        statusEl.textContent = "● ローカル計測";
      }
    }
  }

  global.SportRules = global.SportRules || {};
  global.SportRules.initVisitorCounter = initVisitorCounter;
})(window);
