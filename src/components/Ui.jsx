import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { plans, posts, site } from '../data/site.js';
import { Calendar, Mini, Stars } from './Icons.jsx';
import { EASE, Grow, Loop, Prop, Rise, Ticker, Title } from './Motion.jsx';

export function useTitle(t) { useEffect(() => { document.title = t ? `${t} - Salono` : 'Salono - Barber and salon'; }, [t]); }

export const Button = ({ to, className = '', children, ...rest }) => (to
  ? <Link to={to} className={`btn ${className}`} {...rest}>{children}</Link>
  : <button className={`btn ${className}`} {...rest}>{children}</button>);
export const Tag = ({ children }) => <Rise as="p" className="tag"><img src="/img/tag.svg" alt="" />{children}</Rise>;
export const Head = ({ tag, title, center, width = 566, children }) => <div className={`head ${center ? 'center' : ''}`}><div style={{ maxWidth: width }}><Tag>{tag}</Tag><Title text={title} /></div>{children && <Rise>{children}</Rise>}</div>;
const Stat = ({ dim }) => <><p className="num">1200+</p><p className={dim ? 'dim' : 'grey'}>Serving daily haircut</p></>;
export { Stat };

export const PageHero = ({ title, text, image, width = 561 }) => (
  <>
    <section className="page-hero"><Title as="h1" text={title} /><Rise as="p" style={{ maxWidth: width }}>{text}</Rise></section>
    <div className="wrap overlap">
      <Grow src={image} />
      <Grow className="card"><img src="/img/card-bg.webp" alt="" /><img src="/img/card-shade.webp" alt="" /><div className="card-in"><h2 className="h5">Clean, relaxing, and welcoming environment</h2><Stat dim /></div><img className="tin" src="/img/tin.webp" alt="" /></Grow>
    </div>
  </>
);

export const ServiceCard = ({ s }) => (
  <Rise y={50}>
    <Link to={`/service/${s.slug}`} className="svc">
      <span className="dots"><img src="/img/dots.webp" alt="" /><img src="/img/dots-white.webp" alt="" /></span><h3 className="h5">{s.name}</h3>
      <span className="svc-mid"><img src={s.icon} alt="" /><Loop className="svc-price" seconds={15} label={`$${s.price}`}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <b key={i}>${s.price}</b>)}</Loop></span>
      <p>{s.short}</p>
    </Link>
  </Rise>
);

export const TeamCard = ({ m }) => (
  <Rise className="mate" y={50}><img src={m.image} alt={m.name} loading="lazy" />
    <div className="mate-tag"><div><p>{m.role}</p><h3 className="h5">{m.name}</h3></div>
      <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label={`${m.name} on Facebook`}><img src="/img/facebook.svg" alt="" /></a><a href="https://x.com/" target="_blank" rel="noreferrer" aria-label={`${m.name} on X`}><img src="/img/x.svg" alt="" /></a></div></Rise>
);

export const PostList = ({ items = posts.slice(0, 4) }) => (
  <ul className="rows">{items.map((p) => (
    <Rise as="li" key={p.slug}><Link to={`/blog/${p.slug}`}><span><em>Salon</em><h3 className="h6">{p.title}</h3><time>{p.date}</time></span><img src={p.image} alt="" loading="lazy" /></Link></Rise>))}</ul>
);

export const ReviewCard = ({ r }) => <figure className="review"><Stars /><blockquote>{r.text}</blockquote><figcaption><span><b>{r.name}</b><em>{r.role}</em></span><img src="/img/quote-gold.webp" alt="" /></figcaption></figure>;

export const Checks = ({ items, round }) => <ul className={round ? 'checks round' : 'checks'}>{items.map((t) => <Rise as="li" key={t}><i><img src={round ? '/img/check-round.svg' : '/img/check.svg'} alt="" /></i>{t}</Rise>)}</ul>;

export const Plans = () => <div className="plans">{plans.map((p) => (
  <Rise key={p.name} y={50} className={`plan ${p.dark ? 'is-dark' : ''}`}><h3>{p.name}</h3><p>Available for 1 men</p><p className="price">${p.price}</p><ul>{p.items.map((t) => <li key={t}>{t}<img src="/img/check.svg" alt="" /></li>)}</ul><Button to="/contact" className="wide">Book appointment</Button></Rise>))}</div>;

export const Strip = () => <Loop className="strip" seconds={22.500} label="Haircut photos">{[1, 2, 3, 4, 5].map((i) => <img key={i} src={`/img/strip-${i}.webp`} alt="" />)}</Loop>;

export const Brands = () => <div className="wrap"><Loop className="brands" right seconds={16} label="Partner logos">{[1, 2, 3, 4, 5].map((i) => <img key={i} src={`/img/brand-${i}.webp`} alt="" />)}</Loop></div>;

export function Accordion({ items }) {
  const [open, set] = useState(0); const id = useId();
  return <Rise className="acc" y={50}>{items.map(([q, a], i) => (
    <div key={q} className={open === i ? 'on' : ''}>
      <h3 className="h6"><button aria-expanded={open === i} aria-controls={`${id}${i}`} onClick={() => set(open === i ? -1 : i)}>{q}<Mini name={open === i ? 'minus' : 'plus'} size={14} /></button></h3>
      <AnimatePresence initial={false}>{open === i && <motion.div id={`${id}${i}`} className="acc-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}><p>{a}</p></motion.div>}</AnimatePresence>
    </div>))}</Rise>;
}

const F = ({ icon, label, area, children }) => <label className={`field ${area ? 'area' : ''}`}><span className="sr">{label}</span>{children}<i>{typeof icon === 'string' ? <img src={`/img/f-${icon}.svg`} alt="" /> : icon}</i></label>;

function Combing() {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current; if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { rootMargin: '200px' });
    o.observe(v); return () => o.disconnect();
  }, []);
  return <video ref={ref} src="/video/combing.mp4" poster="/img/combing.webp" muted loop playsInline preload="none" aria-label="A barber combing and cutting hair" />;
}

/** order: the original swaps the date and service fields on the second home page. */
export function FormPanel({ booking = true, serviceFirst }) {
  const [state, set] = useState('');
  const send = async (e) => {
    e.preventDefault(); const form = e.currentTarget; const data = Object.fromEntries(new FormData(form));
    if (!site.formEndpoint) { set('off'); return; }
    set('busy');
    try { const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); if (!r.ok) throw 0; form.reset(); set('ok'); } catch { set('bad'); }
  };
  const msg = { off: 'This form is not connected yet, so nothing was sent.', ok: 'Thank you. Your message was sent.', bad: 'Something went wrong. Please try again.', busy: 'Sending...' }[state];
  const date = <F key="d" icon={<Calendar />} label="Date"><input name="date" type="date" required /></F>;
  const service = <F key="s" icon={<Mini name="down" size={16} />} label="Service"><select name="service" defaultValue="Shave"><option>Hair Cut</option><option>Facial</option><option>Shave</option></select></F>;
  return (
    <div className="panel">
      <Rise y={50}><Combing /></Rise>
      <Rise y={50}><form onSubmit={send}>
        <F icon="user" label="Name"><input name="name" required autoComplete="name" placeholder="Name" /></F>
        <F icon="mail" label="Email address"><input name="email" type="email" required autoComplete="email" placeholder="Email address" /></F>
        {booking ? <><F icon="phone" label="Phone number"><input name="phone" type="tel" required autoComplete="tel" placeholder="Phone number" /></F>{serviceFirst ? [service, date] : [date, service]}</>
          : <F icon="pencil" label="Messages" area><textarea name="message" required placeholder="Messages" /></F>}
        <Button type="submit" className="thin" disabled={state === 'busy'}>{booking ? 'Book appoinment' : 'Get a quote'}</Button>
        <p className="form-msg" role="status">{msg}</p>
      </form></Rise>
    </div>
  );
}

export const Hours = ({ cta }) => (
  <Rise className="hours" y={50}><Tag>Opening hours</Tag><Title text="Opening hours" />
    <dl>{site.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd className={h === 'Holiday' ? 'closed' : ''}>{h}</dd></div>)}</dl>
    <ul>{site.contacts.map(([i, t, to]) => <li key={i}><img src={`/img/i-${i}.svg`} alt="" /><a href={to} target={i === 'pin' ? '_blank' : undefined} rel="noreferrer">{t}</a></li>)}</ul>
    {cta && <Button to="/contact" className="solid wide">Book an appointment</Button>}</Rise>
);

/** Shows a few items first, then more on request. render gets the visible items. */
export function More({ items, first, gold, render }) {
  const [n, set] = useState(first);
  return <>{render(items.slice(0, n))}{n < items.length && <p className="more"><button className={gold ? 'gold' : ''} onClick={() => set(n + first)}>Load more</button></p>}</>;
}
export { Prop, Ticker };
