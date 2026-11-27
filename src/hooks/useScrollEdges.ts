import { useEffect, useRef, useState } from 'react';

interface ScrollEdges {
  scrollable: boolean;
  atStart: boolean;
  atEnd: boolean;
}

/** Tracks whether a horizontal scroller overflows and which edge it is resting on. */
export function useScrollEdges<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState<ScrollEdges>({ scrollable: false, atStart: true, atEnd: true });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => {
      const max = element.scrollWidth - element.clientWidth;
      const next: ScrollEdges = {
        scrollable: max > 1,
        atStart: element.scrollLeft <= 1,
        atEnd: element.scrollLeft >= max - 1,
      };
      setEdges((prev) =>
        prev.scrollable === next.scrollable && prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next,
      );
    };

    update();
    element.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    if (element.firstElementChild) observer.observe(element.firstElementChild);

    return () => {
      element.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  return { ref, ...edges };
}
