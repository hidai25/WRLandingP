// Google Analytics, only after a visitor said yes. Nothing from Google loads
// before that. Change it together with "If you visit our website" in the
// privacy policy (public/privacy).
const ID = 'G-HBJNKQ9VEK';

// A new name: the old message had an Accept button that didn't say what it was for.
export const CHOICE = 'analyticsChoice';
export const DAYS = 150;

export function startAnalytics() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID, {
    cookie_expires: DAYS * 24 * 60 * 60,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(script);
}

// Without a yes, also remove the cookies that older versions of the page saved.
export function forgetAnalytics() {
  const host = window.location.hostname.replace(/^www\./, '');
  document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => n === '_ga' || n.startsWith('_ga_')).forEach((n) => {
    ['', `; domain=${host}`, `; domain=.${host}`].forEach((d) => { document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`; });
  });
}
