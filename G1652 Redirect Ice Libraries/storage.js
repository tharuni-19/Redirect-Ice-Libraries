(() => {
  "use strict";

  const COMPLETED_STORAGE_KEY = "redirect_ice_libraries_completed";

  function safeGetItem(key) {
    try {
      if (typeof localStorage === "undefined") return null;
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSetItem(key, value) {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
  }

  function loadCompletedLevels(maxLevels) {
    const completed = new Set();
    const raw = safeGetItem(COMPLETED_STORAGE_KEY);
    if (!raw) return completed;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach((idx) => {
          if (Number.isInteger(idx) && idx >= 0 && idx < maxLevels) {
            completed.add(idx);
          }
        });
      }
    } catch (_) {
      // Ignore corrupt storage data
    }
    return completed;
  }

  function saveCompletedLevels(completedSet) {
    safeSetItem(
      COMPLETED_STORAGE_KEY,
      JSON.stringify(Array.from(completedSet))
    );
  }

  const exported = {
    COMPLETED_STORAGE_KEY,
    safeGetItem,
    safeSetItem,
    loadCompletedLevels,
    saveCompletedLevels,
  };

  globalThis.ICE_STORAGE = exported;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  }
})();
