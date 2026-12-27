import { useEffect, useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { MotionConfig } from 'motion/react';
import { Footer, Header } from './components/Layout.jsx';
import { Home, HomeTwo } from './pages/Home.jsx';
import * as P from './pages/Pages.jsx';

let lenis;
function SmoothScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lenis = new Lenis({ autoRaf: true, lerp: 0.11 });
    return () => { lenis.destroy(); lenis = null; };
  }, []);
  useLayoutEffect(() => {
    if (!hash) { lenis?.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); return; }
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) lenis ? lenis.scrollTo(el, { offset: -40, duration: 1.2 }) : el.scrollIntoView();
    }, 120);
    return () => clearTimeout(t);
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <SmoothScroll />
      <Header key={pathname} />
      <main id="main" key={`m${pathname}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home-2" element={<HomeTwo />} />
          <Route path="/about" element={<P.About />} />
          <Route path="/service" element={<P.Services />} />
          <Route path="/service/:slug" element={<P.Service />} />
          <Route path="/team" element={<P.Team />} />
          <Route path="/review" element={<P.Reviews />} />
          <Route path="/gallery" element={<P.Gallery />} />
          <Route path="/pricing" element={<P.Pricing />} />
          <Route path="/faq" element={<P.Faq />} />
          <Route path="/blog" element={<P.Blog />} />
          <Route path="/blog/:slug" element={<P.Post />} />
          <Route path="/contact" element={<P.Contact />} />
          <Route path="*" element={<P.NotFound />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
