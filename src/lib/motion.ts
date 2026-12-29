import { useEffect, useRef } from 'react';

const REVEAL = 'main section, main section .grid > :is(article, a, li, button, figure)';

/**
 * 0.3s motion: a page fades in when the route changes, and sections and cards
 * below the fold rise into place as they are scrolled to. The hidden state is
 * only added here, so pages stay complete without JavaScript, and visitors who
 * ask for reduced motion see no movement.
 */
export function usePageMotion(path: string) {
  const previous = useRef(path);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (previous.current !== path) {
      previous.current = path;
      document.getElementById('main')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
    }

    const marked = new Set<HTMLElement>();
    const clear = (element: HTMLElement) => {
      delete element.dataset.reveal;
      element.style.removeProperty('--reveal-delay');
      marked.delete(element);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const element = target as HTMLElement;
          observer.unobserve(element);
          element.dataset.reveal = 'in';
          element.addEventListener('animationend', (event) => event.target === element && clear(element));
        }
      },
      { rootMargin: '0px 0px -6% 0px' }
    );
    // Wait a frame so an anchor link has already scrolled to its section.
    const frame = requestAnimationFrame(() => {
      // Measure everything first: writing between reads would force a layout per element.
      const below = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter((element) => element.getBoundingClientRect().top > window.innerHeight);
      for (const element of below) {
        const isCard = element.tagName !== 'SECTION';
        element.dataset.reveal = 'wait';
        if (isCard) element.style.setProperty('--reveal-delay', `${([...element.parentElement!.children].indexOf(element) % 4) * 60}ms`);
        marked.add(element);
        observer.observe(element);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      marked.forEach(clear);
    };
  }, [path]);
}
