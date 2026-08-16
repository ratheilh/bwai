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

const countdown = document.querySelector('[data-countdown]');

if (countdown) {
  const targetTime = new Date(countdown.dataset.countdown).getTime();
  const countdownLabel = countdown.querySelector('.countdown-label');
  const countdownValues = {
    days: countdown.querySelector('[data-countdown-days]'),
    hours: countdown.querySelector('[data-countdown-hours]'),
    minutes: countdown.querySelector('[data-countdown-minutes]'),
    seconds: countdown.querySelector('[data-countdown-seconds]'),
  };
  let countdownInterval;

  const updateCountdown = () => {
    const remainingTime = targetTime - Date.now();

    if (remainingTime <= 0) {
      Object.values(countdownValues).forEach((element) => {
        if (element) element.textContent = '00';
      });
      countdown.classList.add('is-complete');
      countdown.setAttribute('aria-label', 'Le BWAI 2026 est en cours');
      if (countdownLabel) countdownLabel.textContent = 'Le BWAI 2026 est en cours';
      window.clearInterval(countdownInterval);
      return;
    }

    const days = Math.floor(remainingTime / 86400000);
    const hours = Math.floor((remainingTime % 86400000) / 3600000);
    const minutes = Math.floor((remainingTime % 3600000) / 60000);
    const seconds = Math.floor((remainingTime % 60000) / 1000);

    if (countdownValues.days) countdownValues.days.textContent = String(days).padStart(2, '0');
    if (countdownValues.hours) countdownValues.hours.textContent = String(hours).padStart(2, '0');
    if (countdownValues.minutes) countdownValues.minutes.textContent = String(minutes).padStart(2, '0');
    if (countdownValues.seconds) countdownValues.seconds.textContent = String(seconds).padStart(2, '0');

    countdown.setAttribute(
      'aria-label',
      `Le BWAI 2026 commence dans ${days} jours, ${hours} heures et ${minutes} minutes`,
    );
  };

  if (!Number.isNaN(targetTime)) {
    updateCountdown();
    countdownInterval = window.setInterval(updateCountdown, 1000);
  }
}
