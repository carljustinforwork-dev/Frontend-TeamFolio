import { initializeScreen } from '../../js/main.js';

initializeScreen('splash-screen');

const splash = document.querySelector('#splashScreen');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const exitDelay = reduceMotion ? 250 : 600;
let dismissed = false;

function dismissSplash(event) {
  event?.preventDefault();
  if (dismissed) return;
  dismissed = true;
  splash.classList.add('is-exiting');
  window.setTimeout(() => {
    const landingPage = new URL('/src/pages/onboarding/landing-page.html', window.location.origin);
    window.location.assign(landingPage.href);
  }, exitDelay);
}

window.setTimeout(dismissSplash, reduceMotion ? 500 : 2200);
