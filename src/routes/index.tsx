import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowUp, CalendarDays, Heart, MapPin, Pause, Sparkles } from 'lucide-react';
import { MusicPlayer, type MusicPlayerHandle } from '@/components/wedding/MusicPlayer';
import { GaneshJi } from '@/components/ui/ganeshji';

export const wedding = {
  bride: 'Apsana Neupane',
  groom: 'Sushan Shrestha',
  location: 'Damauli, Tanahun, Nepal',
  dateBS: 'माघ ४, २०८३',
  dateAD: 'January 18, 2027',
};

const description =
  'The Neupane family invite you to the wedding of Apsana Neupane and Sushan Shrestha in Damauli, Tanahun, Nepal.';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Apsana Weds Sushan | शुभ विवाह' },
      { name: 'description', content: description },
      { property: 'og:title', content: 'Apsana Weds Sushan | शुभ विवाह' },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: WeddingInvitation,
});

const ease = [0.16, 1, 0.3, 1] as const;

function Ornament({ small = false }: { small?: boolean }) {
  return (
    <div className={`ornament ${small ? 'small' : ''}`} aria-hidden="true">
      <span />
      <svg viewBox="0 0 80 32">
        <path
          d="M0 16h18l8-8 8 8-8 8-8-8m16 0 6-12 6 12-6 12-6-12m12 0 8-8 8 8-8 8-8-8h18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <span />
    </div>
  );
}

function Mandala({ className = '' }: { className?: string }) {
  return (
    <svg className={`mandala ${className}`} viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <circle cx="200" cy="200" r="148" />
      <circle cx="200" cy="200" r="158" />
      <circle cx="200" cy="200" r="175" />
      {Array.from({ length: 24 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 15} 200 200)`}>
          <path d="M200 42Q172 92 200 126Q228 92 200 42Z" />
          <path d="M200 26Q184 40 200 55Q216 40 200 26Z" />
          <path d="M200 125Q172 166 200 190Q228 166 200 125Z" />
        </g>
      ))}
    </svg>
  );
}

function Diya() {
  return (
    <div className="diya" aria-hidden="true">
      <span className="flame" />
      <svg viewBox="0 0 100 60">
        <path d="M7 15Q50 25 93 15Q83 42 50 43Q17 42 7 15Z" />
        <ellipse cx="50" cy="15" rx="43" ry="8" />
        <path d="M47 43v10H27v4h46v-4H53V43" />
      </svg>
    </div>
  );
}

function FlowerPetals({ paused }: { paused: boolean }) {
  return (
    <div className={`petal-field ${paused ? 'paused' : ''}`} aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => (
        <i
          key={i}
          className={i % 5 === 0 ? 'dust' : i % 2 === 0 ? 'petal marigold-petal' : 'petal rose-petal'}
          style={{
            '--left': `${(i * 37 + 7) % 100}%`,
            '--delay': `${-i * 1.7}s`,
            '--duration': `${15 + (i % 7) * 2}s`,
            '--drift': `${(i % 2 ? 1 : -1) * 70}px`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

function AmbientGlints() {
  return (
    <span className="ambient-glints" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => <i key={i} />)}
    </span>
  );
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 25, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease }}
    >
      {children}
    </motion.div>
  );
}

function CinematicOpening() {
  return (
    <motion.div
      className="reveal-stage"
      initial={false}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <div className="ceremonial-background" />
      <motion.div
        className="ceremonial-glow"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1.1 }}
        transition={{ duration: 2.6 }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.45 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease }}
      >
        <Mandala className="opening-mandala" />
      </motion.div>
      <motion.div
        className="ceremonial-ring"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.4, ease }}
      />
      <div
        style={{
          position: 'absolute', inset: 0, zIndex: 3, display: 'flex',
          flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <GaneshJi opening />
        <motion.div
          initial={{ opacity: 0, scale: 0.7, filter: 'blur(12px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ delay: 0.9, duration: 1.25, ease }}
        >
          <span className="shubha-vivaha" lang="ne" style={{ position: 'static' }}>
            शुभ विवाह
          </span>
        </motion.div>
      </div>
      <div className="ceremonial-particles">
        {Array.from({ length: 18 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37 + 9) % 100}%`,
              top: `${(i * 53 + 15) % 100}%`,
              animationDelay: `${i * 0.09}s`,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function WeddingInvitation() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const musicPlayerRef = useRef<MusicPlayerHandle>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const coverButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (!opening) return;
    const timer = window.setTimeout(() => {
      setOpening(false);
      setOpened(true);
    }, reduced ? 0 : 3000);
    return () => window.clearTimeout(timer);
  }, [opening, reduced]);

  useEffect(() => {
    if (!opened) return;
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [opened]);

  const handleOpenInvitation = () => {
    if (!ready || opening || opened) return;
    void musicPlayerRef.current?.play();
    setOpening(true);
  };

  const handleBackToHero = () => {
    musicPlayerRef.current?.pause();
    setOpened(false);
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    window.requestAnimationFrame(() => coverButtonRef.current?.focus({ preventScroll: true }));
  };

  return (
    <main className={`wedding-page ${paused ? 'motion-paused' : ''}`}>
      <FlowerPetals paused={paused || (ready && !!reduced)} />

      {!opened && (
        <section className="wedding-cover" aria-label="Wedding invitation cover">
          <div className="cover-wash" />
          <div className="cover-florals" aria-hidden="true">
            <span>✿</span><span>❋</span><span>✿</span><span>❋</span><span>✿</span><span>❋</span>
          </div>
          <div className="cover-topline">
         <span
  className="nepali"
  lang="ne"
  style={{
    display: 'block',
    width: '100%',
    textAlign: 'center',
    fontSize: 'clamp(1.6rem, 6vw, 3rem)',
    fontWeight: 400,
    lineHeight: 1.3,
    letterSpacing: 0,
    color: '#f6d98b',
    textShadow: '0 0 18px #d4af37aa',
  }}
>
  ॥ ॐ श्री गणेशाय नमः ॥
</span>
            <span className="topline-star">✧</span>
          </div>

          <motion.div
            className="cover-content"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div>
              <GaneshJi />
              <p className="nepali cover-nepali" lang="ne">शुभ विवाह</p>
              <p className="cover-kicker">TOGETHER WITH OUR FAMILIES</p>
            </div>
            <div>
              <h1 className="cover-names">
                <span><strong>Apsana</strong></span>
                <span className="weds"><i />weds<i /></span>
                <span><strong>Sushan</strong></span>
              </h1>
              <Ornament />
              <p className="full-names">
                <strong>{wedding.bride}</strong>
                <span>&</span>
                <strong>{wedding.groom}</strong>
              </p>
              <p className="cover-date" aria-label="Wedding date">
                <span className="nepali" lang="ne">{wedding.dateBS}</span>
                <span className="cover-date-divider" aria-hidden="true" />
                <time dateTime="2027-01-18">{wedding.dateAD}</time>
              </p>
            </div>
            <div>
              <p className="cover-location">
                <MapPin size={14} strokeWidth={1.3} />
                {wedding.location}
              </p>
              <button
                type="button"
                className="gold-button invitation-button"
                ref={coverButtonRef}
                onClick={handleOpenInvitation}
                disabled={!ready || opening}
              >
                <span className="button-flower" aria-hidden="true">✧</span>
                VIEW INVITATION
                <ArrowDown size={16} strokeWidth={1.4} />
              </button>
              <p className="cover-invitation-message nepali" lang="ne">
                हाम्रा परिवारजन तथा प्रियजनहरूको माया र आशीर्वादले भरिएको यस शुभ अवसरमा उपस्थित भई
                नवदम्पतीलाई आशीर्वाद प्रदान गरिदिनुहुन हार्दिक निमन्त्रणा गर्दछौँ।
              </p>
            </div>
          </motion.div>

          <div className="cover-bottom">
            <span className="nepali" lang="ne">प्रेम, परम्परा र नयाँ सुरुवात</span>
            <span>LOVE · TRADITION · A NEW BEGINNING</span>
          </div>
          <div className="cover-diyas" aria-hidden="true">
            <Diya />
            <Diya />
          </div>
          {ready && (
            <button
              type="button"
              className="animation-control"
              aria-label={paused ? 'Resume decorative animations' : 'Pause decorative animations'}
              aria-pressed={paused}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Sparkles size={15} /> : <Pause size={15} />}
            </button>
          )}
        </section>
      )}

      {opened && (
        <motion.section
          id="invitation"
          className="invitation-body"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="dhaka-border" aria-hidden="true" />
          <button type="button" className="back-to-hero" onClick={handleBackToHero} aria-label="Back to hero cover">
            <ArrowUp size={16} strokeWidth={1.6} />
            BACK
          </button>

    <Reveal className="rx">
  <style>{`
    .rx { padding: 4rem 1rem; }
    .rx-card { position: relative; overflow: hidden; isolation: isolate;
      max-width: 760px; margin: 0 auto; text-align: center; color: #fbeccb;
      padding: 5.5rem clamp(1.5rem, 7vw, 4.5rem) 3.5rem;
      background: radial-gradient(ellipse at 50% 0, #9c1830, #5a0818 45%, #25030a);
      border: 3px solid #d4af37; border-radius: 28px;
      box-shadow: inset 0 0 0 8px #3d0511, inset 0 0 0 10px #d4af37aa,
        0 30px 80px #2a030b99, 0 0 45px #d4af3755; }
    .rx-card .mandala.rx-mandala { position: absolute; z-index: -1; top: -230px; left: 50%;
      width: 520px; height: 520px; margin-left: -260px; stroke: #e8c466;
      opacity: .22; animation: rx-spin 60s linear infinite; }
    .rx-toran { position: absolute; top: 12px; left: 16px; right: 16px;
      display: flex; justify-content: space-between; }
    .rx-toran i { width: 4%; max-width: 22px; aspect-ratio: 1; border-radius: 50%;
      background: radial-gradient(circle, #ffe069, #f59a12 55%, #b94a05);
      box-shadow: 0 0 8px #f59a1288; }
    .rx-toran i:nth-child(even) { transform: translateY(14px) scale(.8); }
    .rx-corner { position: absolute; width: 56px; height: 56px; color: #f0cf75;
      font-size: 2rem; display: grid; place-items: center; }
    .rx-om { display: inline-grid; place-items: center; width: 82px; height: 82px;
      border-radius: 50%; font-size: 2.6rem; color: #4a0712;
      background: radial-gradient(circle at 35% 30%, #fff3c4, #d9a637 70%);
      box-shadow: 0 0 0 5px #5a0818, 0 0 0 7px #d4af37, 0 0 35px #f3c75f99; }
    .rx .eyebrow { color: #f0cf75; }
    .rx-card h2 { font: 700 clamp(2.1rem, 8vw, 3.5rem)/1.2 Georgia, serif;
      color: #ffe9ad; text-shadow: 0 3px 18px #0008; margin: .5rem 0 1.5rem; }
    .rx-text { line-height: 1.95; font-size: 1.08rem; margin: 1.25rem 0; }
    .rx-card .couple-highlight { color: #ffe29a; }
    .rx-hero .couple-highlight { display: block; padding: .5rem 0;
      font: 700 clamp(2.3rem, 10vw, 4rem)/1.3 Georgia, serif;
      background: linear-gradient(100deg, #b8862b, #fff6cf, #d4a13a, #fff6cf, #b8862b);
      background-size: 250% 100%; -webkit-background-clip: text; background-clip: text;
      color: transparent; animation: rx-shine 5s linear infinite; }
    .rx-panel { margin: 2rem 0; padding: 1.75rem 1.25rem; line-height: 2.3;
      font-family: 'Noto Serif Devanagari', serif; color: #4a1018;
      background: linear-gradient(#fff8e6, #f3dfb2); border-radius: 120px 120px 14px 14px;
      padding-top: 3rem; box-shadow: 0 0 0 4px #5a0818, 0 0 0 6px #d4af37; }
    .rx-panel .couple-highlight { color: #8a1026; }
    .rx .family-signature { font-size: 1.8rem; color: #ffe29a; margin: .25rem 0; }
    @keyframes rx-spin { to { transform: rotate(360deg); } }
    @keyframes rx-shine { to { background-position: -250% 0; } }
    .motion-paused .rx * { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .rx * { animation: none !important; } }
  `}</style>

  <div className="rx-card">
    <Mandala className="rx-mandala" />
    <div className="rx-toran" aria-hidden="true">
      {Array.from({ length: 17 }, (_, i) => <i key={i} />)}
    </div>
    {[{ top: 40, left: 12 }, { top: 40, right: 12 },
      { bottom: 12, left: 12 }, { bottom: 12, right: 12 }].map((pos, i) => (
      <span key={i} className="rx-corner" style={pos} aria-hidden="true">❋</span>
    ))}

    <div className="rx-om" aria-hidden="true">ॐ</div>
    <Ornament />
    <p className="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
    <h2 ref={headingRef} tabIndex={-1}>We Cordially Invite You</h2>

    <p className="rx-text rx-hero">
      With the blessings of the Almighty and of our respected elders, relatives and
      well-wishers, we, the Neupane family, cordially invite you to grace the auspicious wedding of our beloved daughter,{' '}
      <strong className="couple-highlight">{wedding.bride}</strong> .{' '}
    </p>

    <p className="rx-text rx-panel" lang="ne">
      भगवानको कृपा तथा हाम्रा आदरणीय , परिवारजन, आफन्तहरू एवं
      शुभचिन्तकहरूको माया र आशीर्वादसहित, आयुष्मती{' '}
      <strong className="couple-highlight">{wedding.bride}</strong> र आयुष्मान्{' '}
      <strong className="couple-highlight">{wedding.groom}</strong> को शुभ विवाहको
      पावन अवसरमा यहाँलाई सपरिवार उपस्थित भई नवदम्पतीलाई आशीर्वाद प्रदान
      गरिदिनुहुन हार्दिक निमन्त्रणा गर्दछौँ।
    </p>

    <p className="rx-text">
      Your gracious presence will add warmth and happiness to our celebration. We
      would be deeply honoured to have you with us as we bless the couple on their
      new journey together.
    </p>
    <p className="rx-text nepali" lang="ne">
      यहाँको गरिमामय उपस्थितिले हाम्रो पारिवारिक खुशीलाई अझ विशेष बनाउनेछ।
    </p>

    <Ornament small />
    <p className="eyebrow">WITH RESPECT & LOVE</p>
    <p className="family-signature nepali" lang="ne">सादर निमन्त्रणा</p>
    <p className="family-signature-sub">The Neupane Family</p>
  </div>
</Reveal>

{false && (
<Reveal className="couple-section section-inner lk">
  <style>{`
    .lk .lk-panel { position: relative; max-width: 780px; margin: 0 auto; overflow: hidden;
      text-align: center; background: #fff8ea; color: #4a1018;
      box-shadow: 0 24px 60px #2a030b44; }
    .lk-band { height: 28px; background:
      conic-gradient(from 45deg, #b3122f 25%, #f2b134 0 50%, #2b1a1a 0 75%, #fff1cf 0)
      0 0 / 28px 28px; }
    .lk-body { padding: 3rem clamp(1.25rem, 6vw, 4rem); }
    .lk .eyebrow { color: #9a6b14; }
    .lk-knot { display: block; width: 100%; height: auto; margin: 1rem 0 1.5rem; }
    .lk-knot path { fill: none; stroke-width: 5; stroke-linecap: round;
      stroke-dasharray: 1; animation: lk-tie 5s ease-in-out infinite alternate; }
    .lk .lk-quote { font: 400 clamp(2rem, 8vw, 3.4rem)/1.3 Georgia, serif;
      color: #8a1026; margin: 0 0 1.25rem; }
    .lk .lk-nepali { font: 700 clamp(1.35rem, 5vw, 2rem)/2 'Noto Serif Devanagari', serif;
      color: #6b0f1f; border-block: 1px solid #b98a2e; padding: .75rem 0; }
    .lk .lk-text { max-width: 30rem; margin: 1.75rem auto 0; line-height: 2; font-size: 1.08rem; }
    @keyframes lk-tie { from { stroke-dashoffset: 1; } 55%, to { stroke-dashoffset: 0; } }
    .motion-paused .lk * { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .lk * { animation: none !important; } }
  `}</style>

  <AmbientGlints />

  <div className="lk-panel">
    <div className="lk-band" aria-hidden="true" />
    <div className="lk-body">
      <p className="eyebrow">A BEAUTIFUL BEGINNING</p>
      {/* <div className="couple-names">
        <h3><strong>Apsana</strong> <em>Neupane</em></h3>
        <Heart className="couple-heart" size={26} strokeWidth={1} />
        <h3><strong>Sushan</strong> <em>Shrestha</em></h3>
      </div> */}

      <svg className="lk-knot" viewBox="0 0 600 140" aria-hidden="true">
        <path pathLength="1" stroke="#b3122f"
          d="M0 70C110 10 190 130 280 80C350 40 340 10 300 20C255 32 270 110 340 100" />
        <path pathLength="1" stroke="#d9a12c"
          d="M600 70C490 10 410 130 320 80C250 40 260 10 300 20C345 32 330 110 260 100" />
      </svg>

      <p className="lk-quote">Two hearts, two families, one beautiful beginning.</p>
      <p className="lk-nepali" lang="ne">दुई मुटु, दुई परिवार, एउटा सुन्दर सुरुवात।</p>
      <p className="lk-text">
        Together, they begin a new journey filled with love, companionship, and
        countless beautiful moments.
      </p>
    </div>
    <div className="lk-band" aria-hidden="true" />
  </div>
</Reveal>
)}

          <Reveal className="details-section section-inner">
            <div className="details-card">
              <div className="card-corner corner-tl" />
              <div className="card-corner corner-tr" />
              <div className="card-corner corner-bl" />
              <div className="card-corner corner-br" />
              <p className="nepali" lang="ne">शुभ विवाह</p>
              <p className="eyebrow">THE WEDDING CEREMONY</p>
              <h3 className="details-couple-names">
                <strong>{wedding.bride}</strong>
                <Heart size={19} />
                <strong>{wedding.groom}</strong>
              </h3>
              <Ornament small />
              <p className="details-blessing">
                On this auspicious day, surrounded by the love and blessings of our families
                and loved ones.
              </p>
              <p className="details-blessing nepali" lang="ne">
                हाम्रा परिवारजन तथा प्रियजनहरूको माया र आशीर्वादले भरिएको यस शुभ अवसरमा उपस्थित भई नवदम्पतीलाई आशीर्वाद प्रदान
              गरिदिनुहुन हार्दिक निमन्त्रणा गर्दछौँ।
              </p>
              <div className="event-grid">
                <div className="date-primary">
                  <CalendarDays size={23} strokeWidth={1.2} />
                  <span>NEPALI DATE</span>
                  <strong lang="ne">{wedding.dateBS}</strong>
                </div>
                <div className="date-secondary">
                  <span>GREGORIAN DATE</span>
                  <strong>{wedding.dateAD}</strong>
                </div>
              </div>
              <p className="details-location">
                <MapPin size={17} />
                {wedding.location}
              </p>
            </div>
          </Reveal>

          <footer className="wedding-closing">
            <div className="closing-inner">
              <Diya />
              <p className="eyebrow">WITH LOVE & BLESSINGS</p>
              <h2><strong>The Neupane  Familiy</strong></h2>
              <Ornament />
              <p className="closing-main">
                Your presence will be our greatest joy, and your blessings will be our most
                treasured gift.
              </p>
              <p className="closing-main nepali" lang="ne">
                यहाँको उपस्थितिले हाम्रो खुशीलाई पूर्णता दिनेछ, अनि यहाँको माया र आशीर्वाद
                हाम्रा लागि अमूल्य उपहार बन्नेछ।
              </p>
              <p className="closing-main">
                We sincerely look forward to celebrating this beautiful beginning with you.
              </p>
              <p className="closing-main nepali" lang="ne">
                यस सुन्दर अवसरमा यहाँसँग खुशी साट्न हामी आतुर छौँ।
              </p>
              <span className="closing-location">{wedding.location}</span>
              <p className="nepali closing-nepali" lang="ne">सादर निमन्त्रणा।</p>
              <span className="closing-end">TWO HEARTS. ONE JOURNEY.</span>
            </div>
          </footer>
        </motion.section>
      )}

      <AnimatePresence>{opening && !reduced && <CinematicOpening />}</AnimatePresence>

      <MusicPlayer ref={musicPlayerRef} visible={opened} />
    </main>
  );
}
