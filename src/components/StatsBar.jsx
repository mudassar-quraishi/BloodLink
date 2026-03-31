import { useEffect, useRef, useState } from 'react';

function AnimatedCounter({ target, suffix = '' }) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    // Animation is triggered by parent via key or visibility
  }, []);

  return <span className="stat-number" dangerouslySetInnerHTML={{ __html: display }} />;
}

export default function StatsBar() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [values, setValues] = useState(['0', '0', '0', '0']);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          animateAll();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  function animateAll() {
    const targets = [
      { idx: 0, target: 12847, suffix: '+' },
      { idx: 1, target: 38290, suffix: '+' },
      { idx: 2, target: 47, suffix: '' },
    ];

    targets.forEach(({ idx, target, suffix }) => {
      let current = 0;
      const increment = target / 80;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setValues((prev) => {
          const next = [...prev];
          next[idx] = Math.floor(current).toLocaleString('en-IN') + `<span>${suffix}</span>`;
          return next;
        });
      }, 20);
    });

    setValues((prev) => {
      const next = [...prev];
      next[3] = '&lt;14<span>min</span>';
      return next;
    });
  }

  return (
    <div className="stats-bar" ref={ref}>
      <div className="stat-item">
        <span className="stat-number" dangerouslySetInnerHTML={{ __html: values[0] }} />
        <div className="stat-label">Registered Donors</div>
      </div>
      <div className="stat-item">
        <span className="stat-number" dangerouslySetInnerHTML={{ __html: values[1] }} />
        <div className="stat-label">Lives Saved</div>
      </div>
      <div className="stat-item">
        <span className="stat-number" dangerouslySetInnerHTML={{ __html: values[2] }} />
        <div className="stat-label">Cities Covered</div>
      </div>
      <div className="stat-item">
        <span className="stat-number" dangerouslySetInnerHTML={{ __html: values[3] }} />
        <div className="stat-label">Avg Response Time</div>
      </div>
    </div>
  );
}
