import { useEffect } from 'react';

const DURATION = 600; // ms – same defaults as scrollCue.js
const INTERVAL = -0.7; // delay step for children of [data-cues]
const PERCENTAGE = 0.75; // element is revealed when its top passes 75% of the viewport

function reveal(el, delay = 0) {
  const cue = el.dataset.cue || el.parentElement?.dataset.cues;
  const duration = Number(el.dataset.duration) || DURATION;
  const extraDelay = Number(el.dataset.delay) || 0;
  el.style.animationName = cue;
  el.style.animationDuration = `${duration}ms`;
  el.style.animationTimingFunction = 'ease';
  el.style.animationDelay = `${delay + extraDelay}ms`;
  el.style.animationDirection = 'normal';
  el.style.animationFillMode = 'both';
  el.dataset.show = 'true';
}

/**
 * React port of scrollCue.init(): animates every [data-cue] element
 * (and children of [data-cues]) when it scrolls into view.
 * Re-scans the DOM whenever `deps` change (e.g. on route change) and
 * whenever new nodes are added inside `rootSelector`.
 */
export default function useScrollCue(deps = [], rootSelector = '#root') {
  useEffect(() => {
    const root = document.querySelector(rootSelector) || document.body;
    const seen = new WeakSet();

    if (!('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-cue], [data-cues] > *').forEach((el) => reveal(el));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const group = el.parentElement?.dataset.cues ? Array.from(el.parentElement.children) : null;
          const index = group ? group.indexOf(el) : 0;
          reveal(el, group ? Math.max(0, index * DURATION * (1 + INTERVAL)) : 0);
          observer.unobserve(el);
        });
      },
      { rootMargin: `0px 0px -${Math.round((1 - PERCENTAGE) * 100)}% 0px` },
    );

    const scan = () => {
      root.querySelectorAll('[data-cue], [data-cues] > *').forEach((el) => {
        if (seen.has(el) || el.dataset.show === 'true') return;
        seen.add(el);
        observer.observe(el);
      });
    };

    scan();
    const mutation = new MutationObserver(scan);
    mutation.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
