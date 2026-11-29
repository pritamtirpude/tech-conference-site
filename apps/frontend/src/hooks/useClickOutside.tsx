import { useEffect, useRef } from "react";
import type { RefObject } from "react";

// `ignoreRef`: an element (e.g. the button that toggles this one) whose clicks
// must not count as "outside", otherwise it closes on mousedown and its own
// click handler immediately reopens it.
function useClickOutside<T extends HTMLElement = HTMLElement>(
  callback: () => void,
  ignoreRef?: RefObject<HTMLElement | null>,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      if (ignoreRef?.current?.contains(event.target as Node)) return;

      if (!el.contains(event.target as Node)) {
        callback();
        return;
      }

      if (el instanceof HTMLDialogElement && event.target === el) {
        const rect = el.getBoundingClientRect();
        const clickedInside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;

        if (!clickedInside) {
          callback();
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [callback, ignoreRef]);

  return ref;
}

export default useClickOutside;
