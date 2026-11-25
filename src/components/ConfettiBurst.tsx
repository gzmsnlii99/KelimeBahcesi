import { AnimatePresence, motion } from 'framer-motion';

interface ConfettiBurstProps {
  /** Her artışta yeni bir konfeti patlaması tetiklenir. */
  burstKey: number;
  /** Patlama merkezinin sahne yüzdesi (0–100). */
  x?: number;
  y?: number;
  simple?: boolean;
}

const COLORS = [
  '#ff595e',
  '#ffca3a',
  '#8ac926',
  '#1982c4',
  '#6a4c93',
  '#ff924c',
  '#f78fb3',
];

interface Particle {
  id: number;
  dx: number;
  peakY: number;
  endY: number;
  rot: number;
  color: string;
  w: number;
  h: number;
  round: boolean;
  delay: number;
  duration: number;
}

const PARTICLES: Particle[] = Array.from({ length: 34 }, (_, i) => {
  const angle = ((i / 34) * Math.PI * 2) + ((i % 3) - 1) * 0.14;
  const speed = 55 + ((i * 37) % 115);
  const dx = Math.cos(angle) * speed * 1.15;
  const up = Math.sin(angle) * speed * 0.85 - 55;
  return {
    id: i,
    dx,
    peakY: Math.min(-24, up),
    endY: up + 120 + ((i * 29) % 70),
    rot: ((i % 2 === 0 ? 1 : -1) * (220 + ((i * 53) % 340))),
    color: COLORS[i % COLORS.length],
    w: i % 4 === 0 ? 9 : 11,
    h: i % 4 === 0 ? 9 : 6,
    round: i % 4 === 0,
    delay: (i % 5) * 0.025,
    duration: 1.05 + (i % 4) * 0.12,
  };
});

/** Doğru yiyecek verildiğinde hayvanın üzerinde konfeti patlaması. */
export function ConfettiBurst({
  burstKey,
  x = 50,
  y = 45,
  simple = false,
}: ConfettiBurstProps) {
  if (simple) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      <AnimatePresence>
        {burstKey > 0 ? (
          <div
            key={burstKey}
            className="confetti-burst"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                className="confetti-piece"
                style={{
                  width: `${p.w}px`,
                  height: `${p.h}px`,
                  borderRadius: p.round ? '999px' : '2px',
                  backgroundColor: p.color,
                }}
                initial={{ x: 0, y: 0, scale: 0.3, rotate: 0, opacity: 1 }}
                animate={{
                  x: [0, p.dx * 0.65, p.dx],
                  y: [0, p.peakY, p.endY],
                  scale: [0.4, 1.15, 0.9],
                  rotate: [0, p.rot * 0.5, p.rot],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: ['easeOut', 'easeIn'],
                  times: [0, 0.38, 1],
                }}
              />
            ))}
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
