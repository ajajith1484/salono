import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { footer, homes, mobileMenu, pages, site } from '../data/site.js';
import { Mini } from './Icons.jsx';
import { Button } from './Ui.jsx';
import { Rise, Title } from './Motion.jsx';

function Drop({ label, columns }) {
  const [open, set] = useState(false); const ref = useRef(null);
  return (
    <li ref={ref} className={`drop ${open ? 'on' : ''}`} onMouseEnter={() => set(true)} onMouseLeave={() => set(false)} onBlur={(e) => !ref.current.contains(e.relatedTarget) && set(false)} onKeyDown={(e) => e.key === 'Escape' && set(false)}>
      <button aria-expanded={open} onClick={(e) => set(e.detail ? true : !open)}>{label}<Mini name="plus" size={16} /></button>
      <AnimatePresence>{open && (
        <motion.div className="drop-box" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.25 }}>
          {columns.map((c, i) => <ul key={i}>{c.map(([l, to]) => <li key={l}><Link to={to} onClick={() => set(false)}>{l}</Link></li>)}</ul>)}
        </motion.div>)}</AnimatePresence>
    </li>
  );
}

export function Header() {
  const [open, set] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && set(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [open]);
  return (
    <motion.header className="header" initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 250, damping: 60, delay: 0.4 }}>
      <nav className="bar" aria-label="Main">
        <Link to="/" className="brand" aria-label={`${site.name}, home`}><img className="on-white" src="/img/logo.webp" alt="" /><img className="on-gold" src="/img/logo-white.webp" alt="" /></Link>
        <ul className="links">
          <Drop label="Home" columns={[homes]} /><Drop label="Pages" columns={pages} />
          <li><NavLink to="/blog" end>News</NavLink></li><li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
        <a className="tel" href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a>
        <Button to="/contact" className="solid bar-cta">Book your slot</Button>
        <button className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => set(!open)}><motion.i animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} /><motion.i animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }} /></button>
      </nav>
      <AnimatePresence>{open && (
        <motion.ul className="sheet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          {mobileMenu.map(([l, to]) => <li key={l}><Link to={to} onClick={() => set(false)}>{l}</Link></li>)}
        </motion.ul>)}</AnimatePresence>
    </motion.header>
  );
}

export const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="foot-top">
        <div className="foot-cta"><Title text="Transform your hair today." /><Rise><Button to="/contact" className="light wide">Book an appointment</Button></Rise></div>
        {footer.map(([t, ls]) => <div key={t}><p className="foot-h">{t}</p><ul>{ls.map(([l, to]) => <li key={l}>{to[0] === '/' ? <Link to={to}>{l}</Link> : <a href={to} target="_blank" rel="noreferrer">{l}</a>}</li>)}</ul></div>)}
      </div>
      <img className="wordmark" src="/img/wordmark.webp" alt="Salono" width="1300" height="190" loading="lazy" />
      <p className="copy">Copyright and design by @Mezario 1990 - 2025</p>
    </div>
  </footer>
);
