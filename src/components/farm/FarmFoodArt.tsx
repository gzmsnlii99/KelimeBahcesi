import type { ReactNode, SVGProps } from 'react';

/**
 * Hayvan yiyeceklerinin çizimleri.
 * Emoji yerine SVG: her ekranda aynı görünür, büyütünce bozulmaz.
 */

function FoodFrame({
  children,
  ...props
}: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" focusable="false" {...props}>
      <ellipse cx="30" cy="54" rx="19" ry="4" fill="#2b4a22" opacity="0.12" />
      {children}
    </svg>
  );
}

/** Yem: ahşap kâse içinde altın renkli yem. */
export function Yem(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <path d="M8 28h44l-5 17c-1 4-5 6-9 6H22c-4 0-8-2-9-6z" fill="#c99a63" />
      <path d="M8 28h44l-1.5 5H9.5z" fill="#a9744f" />
      <ellipse cx="30" cy="28" rx="21" ry="7.5" fill="#a9744f" />
      <ellipse cx="30" cy="27" rx="18" ry="6" fill="#f0cf7a" />
      <g fill="#e2b248">
        <ellipse cx="22" cy="26" rx="2.4" ry="1.5" transform="rotate(-24 22 26)" />
        <ellipse cx="30" cy="24.5" rx="2.4" ry="1.5" transform="rotate(18 30 24.5)" />
        <ellipse cx="38" cy="26" rx="2.4" ry="1.5" transform="rotate(-12 38 26)" />
        <ellipse cx="26" cy="29" rx="2.2" ry="1.4" transform="rotate(28 26 29)" />
        <ellipse cx="35" cy="29" rx="2.2" ry="1.4" transform="rotate(-30 35 29)" />
      </g>
      <g stroke="#c99a63" strokeWidth="2.6" strokeLinecap="round">
        <path d="M30 36v10M22 38l-4 8M38 38l4 8" />
      </g>
    </FoodFrame>
  );
}

/** Ot: uzun yeşil ot tutamı. */
export function Ot(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <g fill="none" strokeLinecap="round">
        <path d="M28 52C25 38 18 26 9 16" stroke="#69b95e" strokeWidth="5" />
        <path d="M30 52C29 36 28 22 24 10" stroke="#7fca6a" strokeWidth="5" />
        <path d="M31 52C34 36 40 24 48 14" stroke="#5aa85f" strokeWidth="5" />
        <path d="M27 52C22 42 14 34 6 30" stroke="#8fd47a" strokeWidth="4" />
        <path d="M34 52C40 44 46 40 54 36" stroke="#6fbf56" strokeWidth="4" />
        <path d="M36 52C42 46 47 44 52 44" stroke="#8fd47a" strokeWidth="3.4" />
      </g>
      <ellipse cx="30" cy="52" rx="15" ry="4" fill="#4f8a4a" opacity="0.5" />
    </FoodFrame>
  );
}

/** Çimen: kısa, sık çim tutamı ve küçük papatya. */
export function Cimen(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <path d="M10 50c2-8 9-12 20-12s18 4 20 12c-12 5-28 5-40 0z" fill="#4f9a4f" />
      <g fill="none" strokeLinecap="round">
        <path d="M16 48c-1-7-3-11-6-14" stroke="#6fbf56" strokeWidth="3.4" />
        <path d="M23 47c0-8 1-13 4-17" stroke="#8fd47a" strokeWidth="3.4" />
        <path d="M30 47c1-8 4-12 8-15" stroke="#69b95e" strokeWidth="3.4" />
        <path d="M37 47c1-7 4-11 8-13" stroke="#7fca6a" strokeWidth="3.4" />
        <path d="M43 48c0-6 2-10 5-12" stroke="#8fd47a" strokeWidth="3.2" />
      </g>
      <g>
        <circle cx="20" cy="35" r="4" fill="#fffdf6" />
        <circle cx="20" cy="35" r="1.6" fill="#f2c14e" />
        <circle cx="43" cy="38" r="3.4" fill="#fffdf6" />
        <circle cx="43" cy="38" r="1.3" fill="#f2c14e" />
      </g>
    </FoodFrame>
  );
}

/** Havuç. */
export function Havuc(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <g>
        <path d="M23 20c-3-5-2-9 2-12 3 4 3 8 1 12z" fill="#4fae63" />
        <path d="M30 19c0-6 3-9 8-10 0 6-2 9-6 11z" fill="#69c273" />
        <path d="M25 20c-4-2-7-1-9 2 4 2 7 2 10 0z" fill="#3f9452" />
        <path d="M20 21h20l-6 26c-1 4-7 4-8 0z" fill="#f28b30" />
        <path d="M22 28h16M23.5 35h13M25 42h10" stroke="#d96f1e" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d="M23 22c2 2 3 4 4 7" stroke="#ffb45c" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </FoodFrame>
  );
}

/** Ekmek: altın renkli somun. */
export function Ekmek(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <path d="M9 43c-4-14 5-26 21-26s25 12 21 26c-1 5-5 8-10 8H19c-5 0-9-3-10-8z" fill="#e0a94e" />
      <path d="M11 40c-2-11 6-20 19-20s21 9 19 20c-1 4-4 6-8 6H19c-4 0-7-2-8-6z" fill="#f0c778" />
      <g stroke="#c58a33" strokeWidth="3" strokeLinecap="round">
        <path d="M20 24l5 12M30 21l5 15M40 23l4 12" />
      </g>
      <path d="M14 46c9 4 23 4 32 0" stroke="#c58a33" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" fill="none" />
    </FoodFrame>
  );
}

/** Mısır: koçan. */
export function Misir(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <ellipse cx="30" cy="33" rx="12" ry="20" fill="#f5c542" />
      <g fill="#e0a92f">
        <path d="M23 20c4 0 6 2 6 5s-2 5-6 5-6-2-6-5 2-5 6-5z" opacity="0.55" />
        <path d="M37 20c4 0 6 2 6 5s-2 5-6 5-6-2-6-5 2-5 6-5z" opacity="0.55" />
        <path d="M23 34c4 0 6 2 6 5s-2 5-6 5-6-2-6-5 2-5 6-5z" opacity="0.55" />
        <path d="M37 34c4 0 6 2 6 5s-2 5-6 5-6-2-6-5 2-5 6-5z" opacity="0.55" />
        <path d="M24 48c3 0 5 1 5 4s-2 4-5 4-5-1-5-4 2-4 5-4z" opacity="0.45" />
      </g>
      <g fill="#fff3b0" opacity="0.7">
        <ellipse cx="24" cy="18" rx="4" ry="3" />
        <ellipse cx="36" cy="44" rx="4" ry="3" />
      </g>
      <path d="M18 22c-7 6-8 18-2 28-7-2-11-10-10-18 1-5 4-8 8-10z" fill="#5aa85f" />
      <path d="M42 22c7 6 8 18 2 28 7-2 11-10 10-18-1-5-4-8-8-10z" fill="#69c273" />
    </FoodFrame>
  );
}

/** Yaprak. */
export function Yaprak(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <path d="M30 8C45 15 51 32 30 52 9 32 15 15 30 8Z" fill="#5aa85f" />
      <path d="M30 10C42 16 46 30 30 46 14 30 18 16 30 10Z" fill="#7bc46b" />
      <path d="M30 16v30" stroke="#3f8f4f" strokeWidth="2.2" strokeLinecap="round" />
      <g stroke="#4f9a4f" strokeWidth="1.8" strokeLinecap="round" fill="none">
        <path d="M30 22l-7 5M30 22l7 5M30 30l-8 5M30 30l8 5M30 38l-6 4M30 38l6 4" />
      </g>
      <path d="M30 46v7" stroke="#4f8a4a" strokeWidth="2.6" strokeLinecap="round" />
    </FoodFrame>
  );
}

/** Kemik. */
export function Kemik(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <g transform="rotate(-32 30 31)" fill="#f7f3e8" stroke="#d9cfc0" strokeWidth="2">
        <rect x="15" y="26" width="30" height="10" rx="4" />
        <circle cx="16" cy="22" r="6" />
        <circle cx="16" cy="40" r="6" />
        <circle cx="44" cy="22" r="6" />
        <circle cx="44" cy="40" r="6" />
      </g>
      <path d="M24 28h12" stroke="#e6ddcc" strokeWidth="2.4" strokeLinecap="round" transform="rotate(-32 30 30)" />
    </FoodFrame>
  );
}

/** Mısır tanesi: üç altın tane. */
export function MisirTanesi(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <g fill="#f5c542" stroke="#dfa82a" strokeWidth="1.4">
        <path d="M22 18c4 0 7 4 7 10s-3 9-7 9-7-3-7-9 3-10 7-10z" />
        <path d="M35 26c4 0 7 4 7 9s-3 8-7 8-7-3-7-8 3-9 7-9z" />
        <path d="M27 36c4 0 7 4 7 8s-3 8-7 8-7-3-7-8 3-8 7-8z" />
      </g>
      <g fill="#fff1ab">
        <ellipse cx="20" cy="23" rx="2.6" ry="3.4" />
        <ellipse cx="33" cy="31" rx="2.4" ry="3.2" />
        <ellipse cx="25" cy="41" rx="2.2" ry="3" />
      </g>
    </FoodFrame>
  );
}

/** Yosun: suda dalgalanan yeşil yosun. */
export function Yosun(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <g fill="none" strokeLinecap="round" strokeWidth="5">
        <path d="M20 52c-5-9 5-13 1-22-3-7-1-12 4-16" stroke="#3f8f4f" />
        <path d="M31 52c-4-10 5-14 1-23-3-7 0-11 4-15" stroke="#69b95e" />
        <path d="M42 52c-4-9 4-14 1-21-2-6 0-10 4-13" stroke="#4fae63" />
      </g>
      <g fill="#bfe8fa" opacity="0.9">
        <circle cx="15" cy="20" r="3.2" />
        <circle cx="47" cy="27" r="2.4" />
        <circle cx="43" cy="12" r="2" />
      </g>
      <ellipse cx="30" cy="53" rx="16" ry="3.4" fill="#5aa9d6" opacity="0.45" />
    </FoodFrame>
  );
}

/** Buğday: başak. */
export function Bugday(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <path d="M30 54V22" stroke="#c99a3f" strokeWidth="3" strokeLinecap="round" />
      <g fill="#e9c46a">
        <ellipse cx="24" cy="20" rx="5" ry="3.4" transform="rotate(-34 24 20)" />
        <ellipse cx="36" cy="20" rx="5" ry="3.4" transform="rotate(34 36 20)" />
        <ellipse cx="24" cy="27" rx="5" ry="3.4" transform="rotate(-34 24 27)" />
        <ellipse cx="36" cy="27" rx="5" ry="3.4" transform="rotate(34 36 27)" />
        <ellipse cx="24" cy="34" rx="5" ry="3.4" transform="rotate(-34 24 34)" />
        <ellipse cx="36" cy="34" rx="5" ry="3.4" transform="rotate(34 36 34)" />
        <ellipse cx="30" cy="14" rx="3.4" ry="5.4" />
      </g>
      <g stroke="#b8862f" strokeWidth="1.8" strokeLinecap="round">
        <path d="M30 14V6M24 20l-5-4M36 20l5-4M24 27l-5-4M36 27l5-4M24 34l-5-4M36 34l5-4" />
      </g>
    </FoodFrame>
  );
}

/** Çiçek. */
export function Cicek(props: SVGProps<SVGSVGElement>) {
  return (
    <FoodFrame {...props}>
      <path d="M30 34v18" stroke="#4fae63" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 44c-7 0-11-4-12-8 7-1 11 2 12 8z" fill="#5aa85f" />
      <g fill="#f7a8c4">
        <ellipse cx="30" cy="16" rx="7" ry="10" />
        <ellipse cx="30" cy="34" rx="7" ry="10" />
        <ellipse cx="21" cy="25" rx="10" ry="7" />
        <ellipse cx="39" cy="25" rx="10" ry="7" />
        <ellipse cx="23.5" cy="18.5" rx="8.5" ry="7" transform="rotate(-45 23.5 18.5)" />
        <ellipse cx="36.5" cy="18.5" rx="8.5" ry="7" transform="rotate(45 36.5 18.5)" />
        <ellipse cx="23.5" cy="31.5" rx="8.5" ry="7" transform="rotate(45 23.5 31.5)" />
        <ellipse cx="36.5" cy="31.5" rx="8.5" ry="7" transform="rotate(-45 36.5 31.5)" />
      </g>
      <circle cx="30" cy="25" r="7" fill="#f2c14e" />
      <circle cx="27.5" cy="23" r="1.6" fill="#e0a92f" />
      <circle cx="32.5" cy="23" r="1.6" fill="#e0a92f" />
      <circle cx="30" cy="28" r="1.6" fill="#e0a92f" />
    </FoodFrame>
  );
}
