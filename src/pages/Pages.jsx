import { useParams } from 'react-router-dom';
import { faqs, gallery, history, posts, reviews, services, site, team } from '../data/site.js';
import { Star } from '../components/Icons.jsx';
import { Grow, Rise, Ticker, Title } from '../components/Motion.jsx';
import { Accordion, Button, Checks, FormPanel, Head, Hours, More, PageHero, Plans, PostList, ReviewCard, ServiceCard, Strip, Tag, TeamCard, useTitle } from '../components/Ui.jsx';

const pic = (n) => `/img/page-${n}.webp`;
const Cards = ({ items }) => <div className="grid3">{items.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>;
const Mates = ({ items }) => <div className="mates">{items.map((m) => <TeamCard key={m.name} m={m} />)}</div>;

export function About() {
  useTitle('About');
  return (
    <>
      <PageHero title="About salon" text="Whether you're here for a fresh fade or a full makeover, we’ve got you covered, our team of expert stylists." image={pic('about')} />
      <section><div className="wrap"><Head tag="About salon" title="Your one & only neighborhood salon & barber shop." center width={610} />
        <div className="two"><div><Rise className="rated"><img src="/img/about-avatars.webp" alt="" /><Star />Star 4.9 rating out of 5.0</Rise>
          <Rise as="p">At Salono, we believe grooming is not just a routine—it's a ritual. Our team of expert stylists and barbers bring years of experience, creativity, and care to every client. From classic cuts to modern styles, we craft looks that suit your personality and lifestyle.</Rise>
          <Title as="h3" className="h5" text="Why choose us?" /><Checks items={['Skilled & certified professionals', 'Clean, relaxing, and welcoming environment']} /><Rise><Button to="/service">Our expertise</Button></Rise></div>
          <Grow src="/img/about-photo.webp" /></div></div></section>
      <section className="white"><div className="wrap mid"><Head tag="Our history" title="Our salon’s happy history"><Button to="/contact">Get in touch</Button></Head>
        <ol className="history">{history.map(([y, t, d], i) => <Rise as="li" key={y} y={50}><p className="year">{y}</p><div><img src={`/img/history-${i + 1}.webp`} alt="" /><div><h3 className="h6">{t}</h3><p>{d}</p></div></div></Rise>)}</ol></div></section>
      <section><div className="wrap"><Head tag="Meet with team" title="Expert grooming consultations" center width={510} /><Mates items={team.slice(0, 3)} /></div></section>
      <section className="dark"><div className="wrap feats"><Grow src="/img/features.webp" /><div><Tag>Features</Tag><Title text="Why choose our services?" />
        <div>{[['Quality service', 'From classic cuts to modern styles, we craft looks that suit your personality.'], ['On-time demand', 'From fades to textured crops, we tailor each cut to match your unique vibe.']].map(([t, d], i) => <Rise key={t}><i><img src={`/img/feature-${i + 1}.webp`} alt="" /></i><h3 className="h6">{t}</h3><p>{d}</p></Rise>)}</div></div></div></section>
      <Strip />
    </>
  );
}

export function Services() {
  useTitle('Service');
  return (<><PageHero title="Our expertise" text="Skilled hands, creative minds—we deliver styles that speak for you with confidence and flair." image={pic('service')} />
    <section><div className="wrap"><More items={services} first={innerWidth < 768 ? 4 : 5} render={(v) => <Cards items={v} />} /></div><div className="wrap gap-t"><FormPanel /></div></section></>);
}

/** The article text comes in blocks: [kind, text or picture, space above]. */
const Article = ({ body, back, children }) => (
  <article className="article">{children}
    {body.map(([k, x, gap], i) => (k === 'img' ? <Grow key={i} src={x} /> : k === 'p' ? <p key={i} style={{ marginTop: gap }}>{x}</p> : k === 'h4' ? <h2 key={i} style={{ marginTop: gap }}>{x}</h2> : <h3 key={i} className="h5" style={{ marginTop: gap }}>{x}</h3>))}
    <p className="back"><Button to={back}>Go back</Button></p></article>
);

export function Service() {
  const { slug } = useParams(); const s = services.find((v) => v.slug === slug); useTitle(s?.name || '404');
  if (!s) return <NotFound />;
  return (<><PageHero title="Single service" text="Passion and precision combined to deliver flawless, personalized styles tailored just for you." image={pic('service-detail')} />
    <section><Article body={s.body} back="/service" /></section>
    <section className="line-top related"><div className="wrap"><h2 className="h5">Related service</h2><Cards items={services.filter((v) => v !== s).slice(0, 3)} /></div></section></>);
}

export function Team() {
  useTitle('Team');
  return (<><PageHero title="Team members" text="Innovative techniques and timeless skills for a look that speaks volumes and inspires confidence." image={pic('team')} />
    <section><div className="wrap close"><More items={team} first={6} render={(v) => <Mates items={v} />} /></div></section></>);
}

export function Reviews() {
  useTitle('Review');
  return (<><PageHero title="User reviews" text="Trained professionals, trend-savvy techniques—your style is in expert hands every step." image={pic('review')} />
    <Ticker text="Expert grooming consultations" className="plain-band" />
    <section className="dark"><div className="wrap close"><Head tag="Testimonials" title="Happy users say’s about shop" center /><More gold items={reviews} first={6} render={(v) => <div className="mates">{v.map((r) => <Rise key={r.name} y={50}><ReviewCard r={r} /></Rise>)}</div>} /></div></section>
    <section><div className="wrap"><Head tag="News & insights" title="Get every updates from here" width={545} /><PostList /></div></section></>);
}

export function Gallery() {
  useTitle('Gallery');
  return (<><PageHero title="Salon overview" text="Precision cuts, flawless color, and expert styling—all delivered with skill and genuine attention." width={461} image={pic('gallery')} />
    <section><div className="wrap"><Head tag="Salon overview" title="Your trusted local barber services" center /><div className="shots">{gallery.map((g) => <Grow key={g} src={g} />)}</div></div><div className="wrap gap-t"><FormPanel /></div></section></>);
}

export function Pricing() {
  useTitle('Pricing');
  return (<><PageHero title="Pricing plans" text="From modern trends to classic styles, we perfect every detail with precision and passion." image={pic('pricing')} />
    <section><div className="wrap"><Plans /></div></section></>);
}

export function Faq() {
  useTitle('FAQ');
  return (<><PageHero title="FAQ page" text="With expert eyes and steady hands, we transform your hair into a confident expression of self." image={pic('faq')} />
    <section><div className="wrap faq2">{faqs.map((f, i) => <Accordion key={i} items={f} />)}</div><div className="wrap gap-t"><Grow src="/img/faq-photo.webp" className="faq-photo" /></div></section></>);
}

export function Blog() {
  useTitle('Blog');
  return (<><PageHero title="Blog & insights" text="Our team combines talent and training to create styles that feel fresh, flawless, and uniquely you." image={pic('blog')} />
    <section><div className="wrap"><More items={posts} first={6} render={(v) => <PostList items={v} />} /></div></section></>);
}

export function Post() {
  const { slug } = useParams(); const p = posts.find((v) => v.slug === slug); useTitle(p ? p.title[0] + p.title.slice(1).toLowerCase() : '404');
  if (!p) return <NotFound />;
  return (<><PageHero title="Single blog" text="Backed by years of salon experience, we deliver results that are polished, personalized, and professional." image={pic('blog-detail')} />
    <section><Article body={p.body} back="/blog"><p className="meta"><em>Salon</em>{p.date.replace('July', 'Jul')}</p></Article></section>
    <section className="line-top related"><div className="wrap"><h2 className="h5">Related news</h2><PostList items={posts.filter((v) => v !== p).slice(0, 4)} /></div></section></>);
}

export function Contact() {
  useTitle('Contact');
  return (<><PageHero title="Get in touch" text="We specialize in making you look great—through expert cuts, color mastery, and honest care." image={pic('contact')} />
    <section><div className="wrap find"><Hours /><Rise className="map" y={50}><iframe src={site.map} title="Map" loading="lazy" referrerPolicy="no-referrer" /></Rise></div>
      <div className="wrap gap-t"><FormPanel booking={false} /></div></section></>);
}

export function NotFound() {
  useTitle('404');
  return <section className="nf"><img className="nf-head" src="/img/nf-head.webp" alt="" /><img className="nf-n" src="/img/nf-404.webp" alt="404" /><Title as="h1" text="Looks like here is nothing" /><Rise><Button to="/">Go back home</Button></Rise></section>;
}
