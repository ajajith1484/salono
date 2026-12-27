import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export const EASE = [0.44, 0, 0.56, 1];

/** Heading whose letters appear one after another. Words never break in the middle. */
export function Title({ text, as = 'h2', className = '' }) {
  const Tag = motion[as];
  let n = 0;
  return (
    <Tag className={className} initial="off" whileInView="on" viewport={{ once: true, amount: 0.3 }} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true"><span className="nowrap">{[...w].map((c, k) => (
          <motion.span key={k} className="char" custom={n++} variants={{ off: { opacity: 0, top: '10px' }, on: (j) => ({ opacity: 1, top: '0px', transition: { duration: 0.4, delay: j * 0.02, ease: EASE } }) }}>{c}</motion.span>
        ))}</span>{' '}</span>
      ))}
    </Tag>
  );
}

export function Rise({ children, as = 'div', y = 24, delay = 0, ...rest }) {
  const Tag = motion[as];
  return <Tag initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5, delay, ease: EASE }} {...rest}>{children}</Tag>;
}

/** Picture that fades in while it grows from 70% to full size. */
export function Grow({ src, alt = '', className = '', children }) {
  return (
    <motion.div className={`grow ${className}`} initial="off" whileInView="on" viewport={{ once: true, amount: 0.15 }}>
      <motion.div className="frame" variants={{ off: { opacity: 0, scale: 0.7 }, on: { opacity: 1, scale: 1 } }} transition={{ duration: 0.8, ease: EASE }}>
        {src && <img src={src} alt={alt} />}{children}
      </motion.div>
    </motion.div>
  );
}

/** Cut-out object that turns with the scroll position. */
export function Prop({ src, className, turn = [0, 60], page, pop }) {
  const ref = useRef(null); const still = useReducedMotion();
  const el = useScroll({ target: ref, offset: ['start end', 'end start'] }).scrollYProgress;
  const { scrollY } = useScroll();
  const p = useTransform(() => (page ? Math.min(1, Math.max(0, (scrollY.get() - page) / 700)) : el.get()));
  const rotate = useSpring(useTransform(p, [0, 1], turn), { stiffness: 150, damping: 30 });
  return (
    <motion.span ref={ref} className={`prop ${className}`} aria-hidden="true" initial={pop && { opacity: 0, scale: 0.5 }} animate={pop && { opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 150, damping: 30, delay: 0.4 }}>
      <motion.img src={src} alt="" style={still ? undefined : { rotate }} />
    </motion.span>
  );
}

/** Endless row. Each half is identical, so the loop has no visible seam. */
export function Loop({ children, className = '', seconds, right, label }) {
  return (
    <div className={`loop ${right ? 'right' : ''} ${className}`} role={label ? 'img' : undefined} aria-label={label}>
      <div style={{ animationDuration: `${seconds}s` }}><div aria-hidden={label ? true : undefined}>{children}</div><div aria-hidden="true" inert>{children}</div></div>
    </div>
  );
}
export const Ticker = ({ text, className = '', seconds = 42 }) => <Loop className={`ticker ${className}`} seconds={seconds} label={text}><b>{text}</b><b>{text}</b></Loop>;

/** Pictures that follow the mouse across a section and fade away behind it. */
export function Trail({ images, children, className = '' }) {
  const [items, set] = useState([]); const last = useRef({ x: -999, y: 0, n: 0 }); const still = useReducedMotion();
  const move = (e) => {
    if (still || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect(); const x = e.clientX - r.left; const y = e.clientY - r.top; const l = last.current;
    if (Math.hypot(x - l.x, y - l.y) < 100) return;
    const id = l.n + 1; last.current = { x, y, n: id };
    set((s) => [...s.slice(-7), { id, x, y, src: images[id % images.length] }]);
    setTimeout(() => set((s) => s.filter((i) => i.id !== id)), 1100);
  };
  return (
    <div className={`trail ${className}`} onPointerMove={move}>
      {children}
      {items.map((i) => <motion.img key={i.id} src={i.src} alt="" style={{ left: i.x, top: i.y, x: '-50%', y: '-50%' }} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.7, 1, 1, 0.9] }} transition={{ duration: 1.1, times: [0, 0.2, 0.6, 1] }} />)}
    </div>
  );
}
