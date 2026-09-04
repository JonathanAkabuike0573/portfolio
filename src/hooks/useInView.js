import { useEffect, useRef, useState } from "react";

export function useInView({ threshold = 0.2, once = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [immediate, setImmediate] = useState(false);
  const firstCheck = useRef(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (firstCheck.current) setImmediate(true);
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
        firstCheck.current = false;
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once]);

  return [ref, inView, immediate];
}
