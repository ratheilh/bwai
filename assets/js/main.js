const menuButton = document.querySelector('.menu-button');
const mainNav = document.querySelector('.main-nav');
const siteHeader = document.querySelector('.site-header');

if (menuButton && mainNav) {
  const navLinks = Array.from(mainNav.querySelectorAll('a[href^="#"]'));
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const updateActiveLink = () => {
    const headerHeight = siteHeader ? siteHeader.offsetHeight : 0;
    const activationLine = window.scrollY + headerHeight + Math.min(window.innerHeight * 0.22, 180);
    let activeId = null;

    navSections.forEach((section) => {
      if (section.offsetTop <= activationLine) {
        activeId = section.id;
      }
    });

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      activeId = navSections.at(-1)?.id || activeId;
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('is-active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let updateRequested = false;
  const requestActiveLinkUpdate = () => {
    if (updateRequested) return;

    updateRequested = true;
    window.requestAnimationFrame(() => {
      updateActiveLink();
      updateRequested = false;
    });
  };

  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('scroll', requestActiveLinkUpdate, { passive: true });
  window.addEventListener('resize', requestActiveLinkUpdate);
  window.addEventListener('load', updateActiveLink);
  updateActiveLink();
}
