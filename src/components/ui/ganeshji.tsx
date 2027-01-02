import { useEffect, useRef, useState, type CSSProperties } from 'react';

const GANESH_IMAGE = '/ganesh.jpg';

const css = `
.gj { --size: clamp(130px, 36vw, 190px); position: relative; isolation: isolate;
  width: var(--size); height: var(--size); flex: none;
  margin: calc(var(--size) * .25) auto;
  animation: gj-enter 1.4s cubic-bezier(.34,1.4,.5,1) both; }
.gj.opening { --size: clamp(170px, 48vw, 270px); }
.gj > * { position: absolute; }

.gj-rays { inset: -38%; z-index: -3; border-radius: 50%;
  background: repeating-conic-gradient(#ffe29a77 0 4deg, transparent 4deg 15deg);
  -webkit-mask: radial-gradient(circle, #000 35%, transparent 70%);
  mask: radial-gradient(circle, #000 35%, transparent 70%);
  animation: gj-spin 40s linear infinite; }

.gj-lotus { inset: -22%; width: 144%; height: 144%; z-index: -2; overflow: visible;
  animation: gj-spin 60s linear infinite reverse; }
.gj-lotus path { transform-origin: 100px 100px; stroke: #ffe29a; stroke-width: 1;
  animation: gj-bloom 1.3s cubic-bezier(.34,1.5,.5,1) both,
    gj-breathe 3.2s 1.8s ease-in-out infinite; }

.gj-ripple { inset: 0; z-index: -1; border-radius: 50%; border: 2px solid #f6d98b;
  opacity: 0; animation: gj-ripple 3.6s ease-out infinite; }

.gj-medal { inset: 0; border-radius: 50%; overflow: hidden; display: grid;
  place-items: center; border: 4px solid #d4af37;
  background: radial-gradient(circle, #fff8e1, #f2b134);
  animation: gj-glow 2.8s ease-in-out infinite; }
.gj-medal img { width: 100%; height: 100%; object-fit: cover;
  animation: gj-zoom 7s ease-in-out infinite alternate; }
.gj-medal::after { content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(115deg, transparent 38%, #fff9 50%, transparent 62%);
  transform: translateX(-120%); animation: gj-shine 4.5s 1.2s ease-in-out infinite; }
.gj-fallback { font-size: calc(var(--size) * .45); color: #6b0f1f; }

.gj-beads { inset: -6%; border-radius: 50%; border: 3px dotted #ffd76a;
  pointer-events: none; animation: gj-spin 24s linear infinite; }

.gj-spark { inset: -26%; pointer-events: none; }
.gj-spark::before { content: '✦'; position: absolute; top: 0; left: 50%; opacity: 0;
  color: #fff3c4; text-shadow: 0 0 10px #ffb627;
  animation: gj-twinkle 2.4s var(--d) ease-in-out infinite; }

.gj-petal { top: -20%; left: var(--x); width: 9px; height: 13px; opacity: 0;
  border-radius: 80% 0 80% 0; background: var(--c); pointer-events: none;
  animation: gj-fall 4s var(--d) linear infinite; }

@keyframes gj-enter { from { opacity: 0; transform: translateY(30px) scale(.4); } }
@keyframes gj-spin { to { transform: rotate(360deg); } }
@keyframes gj-bloom { from { opacity: 0; transform: scale(.3) rotate(-40deg); } }
@keyframes gj-breathe { 50% { transform: scale(1.06); } }
@keyframes gj-ripple { 10% { opacity: .9; } to { opacity: 0; transform: scale(1.75); } }
@keyframes gj-glow {
  0%, 100% { box-shadow: 0 0 0 4px #7a0c22, 0 0 22px #f3c75f88; }
  50% { box-shadow: 0 0 0 4px #7a0c22, 0 0 60px #ffd76a; } }
@keyframes gj-zoom { to { transform: scale(1.07); } }
@keyframes gj-shine { 35%, 100% { transform: translateX(120%); } }
@keyframes gj-twinkle { 50% { opacity: 1; transform: translateY(6px) scale(1.4); } }
@keyframes gj-fall {
  15% { opacity: 1; }
  to { opacity: 0; transform: translate(18px, calc(var(--size) * 1.35)) rotate(320deg); } }

@media (max-width: 600px) {
  .gj { --size: clamp(92px, min(30vw, 15svh), 130px);
    margin: calc(var(--size) * .18) auto; }
  .gj.opening { --size: min(46vw, 24svh); margin-bottom: 48px; }
  .gj .gj-rays { inset: -24%; }
  .gj .gj-lotus { inset: -16%; width: 132%; height: 132%; }
  .gj .gj-spark { inset: -18%; font-size: 12px; }
  .gj .gj-medal { border-width: 3px; }
  .gj .gj-petal, .gj .gj-ripple { display: none; }
}

.motion-paused .gj, .motion-paused .gj *, .motion-paused .gj *::before,
.motion-paused .gj *::after { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .gj, .gj *, .gj *::before, .gj *::after { animation: none !important; } }
`;

export function GaneshJi({ opening = false }: { opening?: boolean }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // catches an image that failed before React loaded
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className={`gj ${opening ? 'opening' : ''}`}>
      <style>{css}</style>
      <span className="gj-rays" aria-hidden="true" />

      <svg className="gj-lotus" viewBox="0 0 200 200" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
            <path
              d="M100 2Q123 24 100 48Q77 24 100 2Z"
              fill={i % 2 ? '#f59a12' : '#c21f45'}
              style={{ animationDelay: `${i * 0.06}s, ${1.8 + (i % 2) * 0.4}s` }}
            />
          </g>
        ))}
      </svg>

      {[0, 1.2, 2.4].map((d) => (
        <span key={d} className="gj-ripple" style={{ animationDelay: `${d}s` }} aria-hidden="true" />
      ))}

      <div className="gj-medal">
        {failed ? (
          <span className="gj-fallback" aria-hidden="true">ॐ</span>
        ) : (
          <img
            ref={imgRef}
            src={GANESH_IMAGE}
            alt="श्री गणेश भगवान"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <span className="gj-beads" aria-hidden="true" />

      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          className="gj-spark"
          style={{ transform: `rotate(${i * 45 + 20}deg)`, '--d': `${(i * 0.7) % 2.4}s` } as CSSProperties}
          aria-hidden="true"
        />
      ))}

      {Array.from({ length: 7 }, (_, i) => (
        <span
          key={i}
          className="gj-petal"
          style={{
            '--x': `${(i * 37 + 5) % 100}%`,
            '--d': `${(i * 0.65).toFixed(2)}s`,
            '--c': i % 2 ? '#ffb627' : '#e0435f',
          } as CSSProperties}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}