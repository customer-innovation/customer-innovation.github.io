(function () {
  'use strict';

  var STORAGE_KEY = 'cit-org-theme';
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var lightMql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function syncThemeButton() {
    if (!themeBtn) return;
    var isLight = root.dataset.theme === 'light';
    themeBtn.setAttribute('aria-pressed', String(isLight));
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    var label = themeBtn.querySelector('.theme-toggle-label');
    if (label) {
      label.textContent = isLight ? 'Dark' : 'Light';
    }
  }

  function applyPreferredTheme() {
    var saved = getSavedTheme();
    if (saved) {
      root.dataset.theme = saved;
    } else {
      root.dataset.theme = lightMql && lightMql.matches ? 'light' : 'dark';
    }
    syncThemeButton();
  }

  applyPreferredTheme();

  if (lightMql) {
    var onSchemeChange = function () {
      if (!getSavedTheme()) {
        applyPreferredTheme();
      }
    };
    if (typeof lightMql.addEventListener === 'function') {
      lightMql.addEventListener('change', onSchemeChange);
    } else if (typeof lightMql.addListener === 'function') {
      lightMql.addListener(onSchemeChange);
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      syncThemeButton();
    });
  }

  var menuBtn = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setMenuOpen(open) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      setMenuOpen(mobileDrawer.hidden);
    });

    mobileDrawer.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !mobileDrawer.hidden) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }
})();
