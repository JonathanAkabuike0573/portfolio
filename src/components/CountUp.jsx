import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";

export default function CountUp({ value, duration = 1200, className }) {
  const [ref, inView, immediate] = useInView({ threshold: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (immediate) {
      setDisplay(value);
      return;
    }

    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    }

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, immediate, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
