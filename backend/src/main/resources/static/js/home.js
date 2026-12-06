/**
 * SkillFolio Homepage Controller
 * - Preserves auth-aware navigation using api.js isAuthenticated()
 * - Implements auto-hiding scroll header (hide on scroll down, show on scroll up)
 * - Controls mobile navigation drawer
 */

document.addEventListener('DOMContentLoaded', () => {
  initAuthAwareNavigation();
  initMobileMenu();
  initScrollHeader();
});

/**
 * Swap Login / Register buttons with Dashboard when user has a JWT token
 */
function initAuthAwareNavigation() {
  if (typeof isAuthenticated !== 'function' || !isAuthenticated()) {
    return;
  }

  const togglePairs = [
    ['nav-login-btn', 'nav-register-btn', 'nav-dashboard-btn'],
    ['mobile-login-btn', 'mobile-register-btn', 'mobile-dashboard-btn'],
    ['footer-login-link', 'footer-register-link', 'footer-dashboard-link']
  ];

  togglePairs.forEach(([loginId, registerId, dashboardId]) => {
    const loginEl = document.getElementById(loginId);
    const registerEl = document.getElementById(registerId);
    const dashboardEl = document.getElementById(dashboardId);

    if (loginEl) loginEl.style.display = 'none';
    if (registerEl) registerEl.style.display = 'none';
    if (dashboardEl) {
      dashboardEl.style.display = dashboardEl.tagName === 'LI' ? 'list-item' : 'inline-flex';
    }
  });
}

/**
 * Mobile hamburger menu drawer controller
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileNavDrawer');

  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    drawer.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('click', (event) => {
    if (!drawer.classList.contains('open')) return;
    if (!toggleBtn.contains(event.target) && !drawer.contains(event.target)) {
      closeDrawer();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/**
 * Auto-hiding header on scroll down, reappearing on scroll up
 * - Always visible at top of page
 * - Uses delta threshold + rAF batching to prevent slow-scroll flicker
 */
function initScrollHeader() {
  const header = document.getElementById('siteHeader');
  const drawer = document.getElementById('mobileNavDrawer');
  if (!header) return;

  let lastScrollY = window.scrollY || window.pageYOffset || 0;
  let ticking = false;
  const SCROLL_DELTA_THRESHOLD = 8;
  const HIDE_START_OFFSET = 80;

  const updateHeader = () => {
    const currentY = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const delta = currentY - lastScrollY;
    const isDrawerOpen = drawer ? drawer.classList.contains('open') : false;

    if (currentY <= 12) {
      header.classList.remove('header-hidden', 'header-scrolled');
      lastScrollY = currentY;
      ticking = false;
      return;
    }

    header.classList.add('header-scrolled');

    if (isDrawerOpen) {
      header.classList.remove('header-hidden');
      lastScrollY = currentY;
      ticking = false;
      return;
    }

    if (Math.abs(delta) >= SCROLL_DELTA_THRESHOLD) {
      if (delta > 0 && currentY > HIDE_START_OFFSET) {
        header.classList.add('header-hidden');
      } else if (delta < 0) {
        header.classList.remove('header-hidden');
      }
      lastScrollY = currentY;
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );
}
