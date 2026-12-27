import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { homeFaqs, posts, services, team, voices } from '../data/site.js';
import { Stars } from '../components/Icons.jsx';
import { EASE, Grow, Loop, Prop, Rise, Ticker, Title, Trail } from '../components/Motion.jsx';
import { Accordion, Brands, Button, Checks, FormPanel, Head, Hours, Plans, PostList, ReviewCard, ServiceCard, Stat, Strip, Tag, TeamCard, useTitle } from '../components/Ui.jsx';

const swap = { initial: { opacity: 0, scale: 1.08 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0 }, transition: { duration: 0.5, ease: EASE } };
const TALK = 'Expert grooming consultations';

const HeroText = () => (
  <>
    <h1 aria-label="Style meets precision">
      <Title as="span" text="Style" />
      <span className="hl"><motion.img src="/img/hero-inline.webp" alt="" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 150, damping: 30, delay: 0.4 }} /><Title as="span" text="Meets" /></span>
      <Title as="span" text="Precision" />
    </h1>
    <Rise as="p" delay={0.3}>Whether you're here for a fresh fade or a full makeover, we’ve got you covered, our team of expert stylists.</Rise>
    <Rise delay={0.4}><Button to="/contact">Book appointment</Button></Rise>
  </>
);

const Voice = () => (
  <section className="white"><div className="wrap voices">
    <Head tag="Testimonials" title="What clients say" />
    <Prop src="/img/razor.webp" className="razor" turn={[0, 30]} />
    <div className="voice">
      <Grow src="/img/voice.webp" />
      <Rise className="voice-card" y={50}>
        <img className="quote" src="/img/quote-light.webp" alt="" />
        <div className="who">{[1, 2, 3].map((i) => <img key={i} src={`/img/avatar-${i}.webp`} alt="" />)}<p><b>Alonso D. Dowson</b><em>Founder Google</em></p></div>
        <Stars />
        <blockquote>"Whether you're here for a classic trim, a modern fade, or a relaxing hot towel shave, our skilled barbers are dedicated to making you look and feel your best. Sit back, relax, and enjoy the experience — because every gentleman deserves to look sharp."</blockquote>
      </Rise>
    </div>
  </div></section>
);

const calm = 'Clean, relaxing, and welcoming environment';
const Facts = () => (
  <section><div className="wrap">
    <Head tag="Fun facts" title="Being better informed means making a good and better decisions" center width={735} />
    <div className="facts">
      <Rise y={100} className="fact wide"><Grow src="/img/blog-3.webp" /><i className="shade" /><div><Stat dim /></div></Rise>
      <Rise y={100} className="fact white"><div><h3 className="h5">{calm}</h3><Stat /></div><Prop src="/img/bowl.webp" className="bowl" turn={[0, 0]} /></Rise>
      <Rise y={100} className="fact gold"><div><h3 className="h5">{calm}</h3><Stat dim /></div><Prop src="/img/tin.webp" className="tin" turn={[0, 0]} /></Rise>
      <Rise y={100} className="fact wide"><Grow src="/img/rewards.webp" /><img className="shade" src="/img/rewards-shade.webp" alt="" /><div><h3 className="h5">Meet with rewards</h3><p className="awards"><img src="/img/award-1.webp" alt="Hyper best award" /><img src="/img/award-2.webp" alt="Ultra award" /></p></div></Rise>
    </div>
  </div></section>
);

export function Home() {
  useTitle();
  const [post, setPost] = useState(0);
  return (
    <>
      <section className="hero"><img className="hero-bg" src="/img/hero.webp" alt="" fetchPriority="high" /><div className="wrap"><HeroText /></div><Prop pop page={550} src="/img/hero-brush.webp" className="hero-brush" turn={[0, 60]} /></section>
      <section className="about-sec"><div className="wrap about">
        <div><Tag>About salon</Tag><Title text="Your trusted salon & barber shop." /><Grow src="/img/about-tall.webp" className="tall" /></div>
        <div><Grow src="/img/about-wide.webp" className="short" />
          <Rise className="why" y={50}><h3 className="h5">Why choose us?</h3><p>From classic cuts to modern styles, we craft looks that suit your personality and lifestyle.</p>
            <Checks round items={['Skilled & certified professionals', 'Clean, relaxing, and welcoming environment', 'Personalized grooming consultations']} /><Button to="/service" className="wide">Our expertise</Button></Rise></div>
      </div><Brands /></section>
      <section className="line-top"><div className="wrap"><Head tag="Our services" title="Your trusted local barber services" center /><div className="grid3">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div></div></section>
      <Voice />
      <Facts />
      <section className="open"><Grow src="/img/hours.webp" className="cover" /><div className="wrap"><Hours cta /></div></section>
      <section><div className="wrap"><Head tag="Meet with team" title="Expert grooming consultations"><Button to="/contact">Join with us</Button></Head><div className="mates">{team.slice(0, 3).map((m) => <TeamCard key={m.name} m={m} />)}</div></div></section>
      <Ticker text={TALK} className="gold-band" />
      <Trail className="browse" images={[2, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => `/img/blog-${n}.webp`)}>
        <Link to="/gallery"><Title text="Browse our latest haircuts, styles, and transformations." /></Link>
        <Grow className="browse-m" src="/img/browse-mobile.webp" />
      </Trail>
      <section className="line-wide"><div className="wrap"><Head tag="News & insights" title="Get every updates from here" />
        <div className="news"><div className="swap"><AnimatePresence initial={false}><motion.img key={post} src={posts[post].image} alt="" {...swap} /></AnimatePresence></div>
          <ul>{posts.slice(0, 3).map((p, i) => <li key={p.slug} className={i === post ? 'on' : ''} onMouseEnter={() => setPost(i)} onFocus={() => setPost(i)}><Link to={`/blog/${p.slug}`}><em>Salon</em><h3 className="h6">{p.title}</h3><time>{p.date}</time></Link></li>)}</ul></div>
      </div></section>
    </>
  );
}

export function HomeTwo() {
  useTitle('Home 02');
  const [s, setS] = useState(0);
  return (
    <>
      <section className="hero2"><div className="wrap"><HeroText />
        <Grow className="hero2-pic" src="/img/hero2.webp"><img src="/img/hero2-frame.webp" alt="" /><p className="rating"><img src="/img/star.svg" alt="" />4.9 ratings</p></Grow>
        <Prop pop page={1} src="/img/hero2-razor.webp" className="hero2-razor" turn={[0, 60]} /></div></section>
      <section className="white about2-sec"><div className="wrap about2"><div><Tag>About salon</Tag><Grow src="/img/about2.webp" /></div>
        <div><Title text="Your one & only neighborhood salon & barber shop." /><Rise as="p">At Salono, we believe grooming is not just a routine—it's a ritual. Our team of expert stylists and barbers bring years of experience, creativity, and care to every client. From classic cuts to modern styles, we craft looks that suit your personality and lifestyle.</Rise>
          <Checks items={['Skilled & certified professionals', 'Clean, relaxing, and welcoming environment']} /><Rise><Button to="/service">Our expertise</Button></Rise></div></div><Brands /></section>
      <Ticker text={TALK} className="plain-band" />
      <section className="flush-t"><div className="wrap"><Head tag="Our services" title="Your trusted local barber services" />
        <div className="svc-list"><div><ul>{services.slice(0, 4).map((v, i) => <li key={v.slug} className={i === s ? 'on' : ''} onMouseEnter={() => setS(i)} onFocus={() => setS(i)}><Link to={`/service/${v.slug}`}><img src={v.icon} alt="" /><h3 className="h5">{v.name}</h3></Link></li>)}</ul><Rise><Button to="/service">More services</Button></Rise></div>
          <Grow className="swap"><AnimatePresence initial={false}><motion.img key={s} src={['/img/service-1.webp', '/img/service-2.webp', '/img/blog-2.webp', '/img/blog-5.webp'][s]} alt="" {...swap} /></AnimatePresence></Grow></div></div></section>
      <section className="dark"><div className="wrap"><Head tag="Testimonials" title="Happy users say’s about shop" center /><Loop className="review-loop" seconds={26} >{voices.map((r) => <ReviewCard key={r.name} r={r} />)}</Loop></div></section>
      <section><div className="wrap split-faq"><Head tag="FAQ page" title="Get every answer from here." /><Accordion items={homeFaqs} /></div><div className="wrap gap-t"><FormPanel serviceFirst /></div></section>
      <section className="pattern"><div className="wrap"><Head tag="Pricing table" title="Reliable service plan" center width={1300} /><Plans /></div></section>
      <section className="white"><div className="wrap team2"><Head tag="Meet with team" title="Meet with our team" width={300} /><div>{team.slice(0, 4).map((m) => <TeamCard key={m.name} m={m} />)}</div></div></section>
      <section><div className="wrap"><Head tag="News & insights" title="Get every updates from here" center width={545} /><PostList /></div></section>
      <Strip />
    </>
  );
}
