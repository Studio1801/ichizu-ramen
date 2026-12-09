import { useEffect, useRef, useState } from 'react';
import { useReducedMotion, useScroll, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Menu as MenuIcon, X as CloseIcon } from 'lucide-react';
import { Logo } from '@/components/Logo';
import HomeBelowFold from './HomeBelowFold';

import heroImg from '@/assets/real/hero-new.jpg';
import heroVideo from '@/assets/hero.mp4';

export default function Home() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 180]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;

    // Set native properties before requesting playback, including on Safari.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    let pending = false;
    let disposed = false;
    const startVideo = () => {
      if (disposed || document.hidden || !video.paused || pending) return;
      pending = true;
      void video.play().catch(() => {
        // Browser policy may require a real user gesture. Keep the poster.
      }).finally(() => { pending = false; });
    };
    video.addEventListener('loadeddata', startVideo);
    video.addEventListener('canplay', startVideo);
    document.addEventListener('visibilitychange', startVideo);
    window.addEventListener('pageshow', startVideo);
    document.addEventListener('touchend', startVideo, { passive: true });
    document.addEventListener('pointerup', startVideo, { passive: true });
    document.addEventListener('keydown', startVideo);
    startVideo();

    return () => {
      disposed = true;
      video.removeEventListener('loadeddata', startVideo);
      video.removeEventListener('canplay', startVideo);
      document.removeEventListener('visibilitychange', startVideo);
      window.removeEventListener('pageshow', startVideo);
      document.removeEventListener('touchend', startVideo);
      document.removeEventListener('pointerup', startVideo);
      document.removeEventListener('keydown', startVideo);
    };
  }, [reduceMotion]);

  useEffect(() => {
    setIsScrolled(scrollY.get() > 40);
    return scrollY.on('change', (latest) => setIsScrolled(latest > 40));
  }, [scrollY]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const controls = menuRef.current?.querySelectorAll<HTMLElement>('button, a[href]');
    controls?.[0]?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        window.requestAnimationFrame(() => menuToggleRef.current?.focus());
      }
      if (event.key === 'Tab' && controls?.length) {
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const desktop = window.matchMedia('(min-width: 640px)');
    const closeOnDesktop = () => { if (desktop.matches) setMobileMenuOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    window.requestAnimationFrame(() => menuToggleRef.current?.focus());
  };

  const followMenuLink = (id: string) => {
    setMobileMenuOpen(false);
    window.requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
  };

  const navLinks = [
    { id: 'menu', label: 'Menu' },
    { id: 'philosophy', label: 'Our Story' },
    { id: 'gallery', label: 'Gallery' },
  ];

  return (
    <div className="bg-background min-h-screen text-foreground overflow-x-clip selection:bg-white/20 selection:text-white">
      <a href="#menu" className="skip-link">Skip to menu</a>
      <nav aria-label="Main navigation" aria-hidden={mobileMenuOpen || undefined} inert={mobileMenuOpen} className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 text-white ${isScrolled ? 'bg-background/95' : 'bg-black/30'}`}>
        <a aria-label="Ichizu, back to top" className="flex items-center gap-3 min-h-11" href="#hero">
          <Logo className="w-8 h-8" />
          <span className="font-serif tracking-widest text-sm uppercase hidden sm:block">Ichizu</span>
        </a>
        <div className="hidden sm:flex gap-6 text-xs tracking-widest uppercase font-sans items-center">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="inline-flex min-h-11 items-center hover:text-white/70 transition-colors">{link.label}</a>
          ))}
          <a href="#visit" className="border border-white/40 rounded-full px-4 min-h-11 inline-flex items-center normal-case tracking-normal hover:bg-white hover:text-black transition-colors">Visit Us</a>
        </div>
        <div className="flex sm:hidden items-center gap-3 text-xs font-sans">
          <a href="#visit" className="border border-white/40 rounded-full px-4 min-h-11 inline-flex items-center hover:bg-white hover:text-black transition-colors">Visit Us</a>
          <button ref={menuToggleRef} onClick={() => setMobileMenuOpen(true)} aria-label="Open menu" aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" className="flex h-11 w-11 items-center justify-center">
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div ref={menuRef} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Site navigation" className="fixed inset-0 z-[60] bg-background flex flex-col items-center justify-center gap-7 overflow-y-auto px-6 py-24 sm:hidden">
          <button onClick={closeMenu} aria-label="Close menu" className="absolute right-6 top-5 flex h-11 w-11 items-center justify-center"><CloseIcon className="w-6 h-6" /></button>
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={() => followMenuLink(link.id)} className="font-serif text-3xl min-h-12 text-white/90 hover:text-white">{link.label}</a>
          ))}
          <a href="#visit" onClick={() => followMenuLink('visit')} className="font-serif text-3xl min-h-12 text-white/90 hover:text-white">Visit</a>
        </div>
      )}

      <main inert={mobileMenuOpen}>
        <section id="hero" tabIndex={-1} aria-label="Ramen Ichizu & Bar" className="relative min-h-[42rem] h-[100svh] w-full flex items-center justify-center overflow-hidden px-6 pb-24 pt-28">
          <m.div style={{ y: reduceMotion ? 0 : heroY }} className="absolute inset-0 w-full h-full">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <video ref={videoRef} src={reduceMotion ? undefined : heroVideo} preload="auto" autoPlay={!reduceMotion} muted loop playsInline poster={heroImg} aria-hidden="true" className="w-full h-full object-cover object-center" />
          </m.div>
          <div className="relative z-20 text-center flex flex-col items-center max-w-xl">
            <span aria-hidden="true" lang="ja" className="text-[7rem] md:text-[11rem] font-serif leading-none text-white/95 mb-6">一途</span>
            <h1 className="font-sans text-xl sm:text-2xl font-normal tracking-[0.06em] text-white">Ramen Ichizu &amp; Bar</h1>
            <p className="mt-4 font-sans uppercase tracking-[0.18em] text-[11px] sm:text-xs text-white/80">Single-Minded Devotion</p>
            <p className="mt-6 font-sans text-sm text-white/80">Japanese soul food in Salt Lake City's Central Ninth</p>
            <a href="#menu" className="mt-8 min-h-12 inline-flex items-center px-7 bg-white text-black font-sans text-sm hover:bg-white/85 transition-colors">Explore the menu</a>
          </div>
        </section>
        <HomeBelowFold />
      </main>
    </div>
  );
}
