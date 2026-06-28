import { useEffect, useRef, useState } from "react";

/**
 * Animates a number counting up from 0 to `target` once the
 * attached ref scrolls into view. Returns [ref, currentValue].
 */
export default function useCountUp(target, threshold = 0.4) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const step = Math.max(1, Math.ceil(target / 30));
            let current = 0;
            const tick = () => {
              current += step;
              if (current >= target) {
                setValue(target);
                return;
              }
              setValue(current);
              requestAnimationFrame(tick);
            };
            tick();
            observer.unobserve(el);
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, threshold]);

  return [ref, value];
}
