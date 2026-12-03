import { initializeScreen } from '../../js/main.js';

initializeScreen('landing-page');

const root = document.documentElement;
root.classList.add('js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal meaningful groups as they enter the viewport. The initial state remains visible
// when JavaScript is unavailable, so the page never depends on motion to be readable.
const revealItems = document.querySelectorAll('.content-section, .final-cta, .landing-footer, .trust-bar, .hero-copy > *, .hero-project');
revealItems.forEach((item) => item.classList.add('reveal'));
if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      current.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Stagger repeated content without changing its layout.
document.querySelectorAll('.comparison-grid, .benefit-grid, .steps-grid, .preview-grid, .pricing-grid').forEach((group) => {
  [...group.children].forEach((item, index) => item.style.setProperty('--reveal-delay', `${Math.min(index * 55, 220)}ms`));
});

// Rotate only the blue hero word; the static phrase and its reserved width never move.
const typedPhrase = document.querySelector('#typed-phrase');
if (typedPhrase && !reduceMotion) {
  const words = ['milestone.', 'project.', 'deadline.', 'goal.', 'team.', 'semester.'];
  const longest = words.reduce((longestWord, word) => word.length > longestWord.length ? word : longestWord, '');
  typedPhrase.style.minWidth = `${longest.length}ch`;
  typedPhrase.setAttribute('aria-label', words[0]);
  let wordIndex = 0;
  let characterIndex = words[0].length;
  let deleting = true;
  const typeSpeed = 68;
  const deleteSpeed = 38;
  const pause = 1050;
  const tick = () => {
    const word = words[wordIndex];
    if (deleting) {
      characterIndex -= 1;
      typedPhrase.textContent = word.slice(0, characterIndex);
      if (characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        window.setTimeout(tick, 260);
        return;
      }
    } else {
      const nextWord = words[wordIndex];
      characterIndex += 1;
      typedPhrase.textContent = nextWord.slice(0, characterIndex);
      typedPhrase.setAttribute('aria-label', nextWord);
      if (characterIndex === nextWord.length) {
        deleting = true;
        window.setTimeout(tick, pause);
        return;
      }
    }
    window.setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
  };
  window.setTimeout(tick, pause);
}

const billingOptions = document.querySelectorAll('.billing-option');
const leaderPrice = document.querySelector('#leader-price');
const leaderPriceNote = document.querySelector('#leader-price-note');
billingOptions.forEach((option) => {
  option.addEventListener('click', () => {
    const semester = option.dataset.billing === 'semester';
    billingOptions.forEach((item) => {
      const active = item === option;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (leaderPrice && leaderPriceNote) {
      leaderPrice.textContent = semester ? '₱499/semester' : '₱199/month';
      leaderPriceNote.textContent = semester ? 'Free during academic pilot · about $8.80' : 'Free during academic pilot · per team (about $3.50)';
    }
  });
});

// Duplicate the logo group once so the marquee loops without a jump or gap.
const track = document.querySelector('.trust-track');
const logoGroup = track?.querySelector('.trust-logo-group');
if (track && logoGroup && !reduceMotion) {
  const duplicate = logoGroup.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  track.append(duplicate);
  requestAnimationFrame(() => track.classList.add('is-ready'));
}

// Hide the sticky navigation only after a meaningful downward scroll; reveal it on return.
const header = document.querySelector('.landing-header');
let lastScroll = window.scrollY;
let scrollTimer;
window.addEventListener('scroll', () => {
  if (!header || reduceMotion) return;
  const current = window.scrollY;
  header.classList.toggle('is-scrolled', current > 12);
  if (Math.abs(current - lastScroll) > 8) header.classList.toggle('is-hidden', current > lastScroll && current > 96);
  lastScroll = current;
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(() => header.classList.remove('is-hidden'), 180);
}, { passive: true });

// Animate FAQ disclosure without relying on the browser's instant details toggle.
document.querySelectorAll('.faq-list details').forEach((detail) => {
  const summary = detail.querySelector('summary');
  const answer = detail.querySelector('p');
  if (!summary || !answer) return;
  answer.classList.add('faq-answer');
  if (detail.open) {
    answer.style.maxHeight = `${answer.scrollHeight}px`;
    answer.style.opacity = '1';
  } else {
    answer.style.maxHeight = '0px';
    answer.style.opacity = '0';
  }
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    const opening = !detail.open;
    if (opening) {
      detail.open = true;
      answer.style.maxHeight = '0px';
      answer.style.opacity = '0';
      requestAnimationFrame(() => {
        answer.style.maxHeight = `${answer.scrollHeight}px`;
        answer.style.opacity = '1';
      });
    } else {
      answer.style.maxHeight = `${answer.scrollHeight}px`;
      requestAnimationFrame(() => {
        answer.style.maxHeight = '0px';
        answer.style.opacity = '0';
      });
      window.setTimeout(() => { detail.open = false; }, 300);
    }
  });
});
