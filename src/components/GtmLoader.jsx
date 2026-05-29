import { useEffect } from 'react';

const GTM_ID = 'GTM-P2ZVXGXL';
const CLARITY_ID = process.env.REACT_APP_CLARITY_ID;

function GtmLoader() {
  useEffect(() => {
    let fallbackTimer = null;
    let idleCallbackId = null;

    const schedule = (fn) => {
      if ('requestIdleCallback' in window) {
        idleCallbackId = window.requestIdleCallback(fn, { timeout: 1500 });
      } else {
        fn();
      }
    };

    const loadGtm = () => {
      if (window.__gtmLoaded) return;
      if (document.getElementById('gtm-script')) return;
      window.__gtmLoaded = true;

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        'gtm.start': new Date().getTime(),
        event: 'gtm.js',
      });

      const script = document.createElement('script');
      script.id = 'gtm-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.body.appendChild(script);
    };

    const loadClarity = () => {
      if (!CLARITY_ID) return;
      if (window.__clarityLoaded) return;
      if (document.getElementById('clarity-script')) return;
      window.__clarityLoaded = true;

      (function (c, l, a, r, i, t, y) {
        c[a] =
          c[a] ||
          function () {
            (c[a].q = c[a].q || []).push(arguments);
          };
        t = l.createElement(r);
        t.async = 1;
        t.id = 'clarity-script';
        t.src = `https://www.clarity.ms/tag/${i}`;
        y = l.getElementsByTagName(r)[0];
        y.parentNode.insertBefore(t, y);
      })(window, document, 'clarity', 'script', CLARITY_ID);
    };

    const loadAnalytics = () => {
      schedule(() => {
        loadGtm();
        loadClarity();
      });
      removeListeners();
    };

    const removeListeners = () => {
      window.removeEventListener('scroll', loadAnalytics, listenerOptions);
      window.removeEventListener('click', loadAnalytics, listenerOptions);
      window.removeEventListener('touchstart', loadAnalytics, listenerOptions);
      window.removeEventListener('keydown', loadAnalytics, listenerOptions);
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
      }
      if (idleCallbackId && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleCallbackId);
      }
    };

    const listenerOptions = { once: true, passive: true };
    window.addEventListener('scroll', loadAnalytics, listenerOptions);
    window.addEventListener('click', loadAnalytics, listenerOptions);
    window.addEventListener('touchstart', loadAnalytics, listenerOptions);
    window.addEventListener('keydown', loadAnalytics, listenerOptions);
    fallbackTimer = setTimeout(loadAnalytics, 3000);

    return removeListeners;
  }, []);

  return null;
}

export default GtmLoader;
