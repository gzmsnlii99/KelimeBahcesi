import type { ReactNode, SVGProps } from 'react';

/**
 * Çiftlik hayvanlarının tam gövde çizimleri.
 * Emoji'lerin çoğu yalnızca kafa gösterdiği için hepsi SVG ile çizildi.
 */

function Art({
  children,
  noShadow = false,
  ...props
}: SVGProps<SVGSVGElement> & { children: ReactNode; noShadow?: boolean }) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" focusable="false" {...props}>
      {noShadow ? null : (
        <ellipse cx="60" cy="93" rx="31" ry="5.5" fill="#2b4a22" opacity="0.14" />
      )}
      {children}
    </svg>
  );
}

const legColor = '#f6ead9';
const hoof = '#4a4650';

export function Cow(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <rect x="33" y="66" width="7" height="21" rx="3" fill={legColor} />
      <rect x="46" y="68" width="7" height="19" rx="3" fill={legColor} />
      <rect x="60" y="68" width="7" height="19" rx="3" fill={legColor} />
      <rect x="73" y="66" width="7" height="21" rx="3" fill={legColor} />
      <rect x="33" y="83" width="7" height="6" rx="3" fill={hoof} />
      <rect x="46" y="83" width="7" height="6" rx="3" fill={hoof} />
      <rect x="60" y="83" width="7" height="6" rx="3" fill={hoof} />
      <rect x="73" y="83" width="7" height="6" rx="3" fill={hoof} />
      <path d="M30 50c-6 7-6 15-2 21" stroke="#3f4450" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="28" cy="73" r="3.5" fill="#3f4450" />
      <ellipse cx="54" cy="56" rx="28" ry="19" fill="#fdf8f2" />
      <path d="M37 45c9-9 20-8 24 1 3 6-2 12-12 12s-15-7-12-13z" fill="#3f4450" />
      <ellipse cx="70" cy="52" rx="10" ry="7" fill="#3f4450" />
      <ellipse cx="52" cy="73" rx="9" ry="6" fill="#f6c9c9" />
      <ellipse cx="74" cy="35" rx="6.5" ry="4" fill="#fdf8f2" stroke="#e7d8c6" strokeWidth="1.2" transform="rotate(-22 74 35)" />
      <ellipse cx="100" cy="36" rx="6" ry="4" fill="#fdf8f2" stroke="#e7d8c6" strokeWidth="1.2" transform="rotate(20 100 36)" />
      <ellipse cx="87" cy="46" rx="15" ry="12.5" fill="#fdf8f2" />
      <path d="M76 33c1-4 4-6 7-5" stroke="#e8d9b8" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M99 34c0-4-3-6-6-5" stroke="#e8d9b8" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="93" cy="54" rx="9" ry="7" fill="#f6c9c9" />
      <circle cx="89" cy="53" r="1.4" fill="#b97676" />
      <circle cx="96" cy="53" r="1.4" fill="#b97676" />
      <circle cx="84" cy="42" r="2.2" fill="#3b2f2a" />
      <circle cx="97" cy="42" r="2.2" fill="#3b2f2a" />
    </Art>
  );
}

export function Horse(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <rect x="35" y="68" width="7" height="20" rx="3" fill="#9c5a30" />
      <rect x="47" y="69" width="7" height="19" rx="3" fill="#9c5a30" />
      <rect x="60" y="69" width="7" height="19" rx="3" fill="#9c5a30" />
      <rect x="72" y="68" width="7" height="20" rx="3" fill="#9c5a30" />
      <rect x="35" y="83" width="7" height="6" rx="2" fill="#4a2c18" />
      <rect x="47" y="83" width="7" height="6" rx="2" fill="#4a2c18" />
      <rect x="60" y="83" width="7" height="6" rx="2" fill="#4a2c18" />
      <rect x="72" y="83" width="7" height="6" rx="2" fill="#4a2c18" />
      <path d="M27 46c-8 6-10 18-8 30" stroke="#6e3f22" strokeWidth="7" fill="none" strokeLinecap="round" />
      <ellipse cx="53" cy="59" rx="27" ry="16" fill="#b06a3b" />
      <path d="M68 52c5-9 9-16 11-24l18 6c-4 9-9 17-15 24z" fill="#b06a3b" />
      <path d="M70 50c4-9 8-15 10-22l-6-2c-3 8-7 15-11 22z" fill="#6e3f22" />
      <ellipse cx="88" cy="27" rx="10" ry="12.5" fill="#b06a3b" transform="rotate(18 88 27)" />
      <ellipse cx="97" cy="34" rx="7.5" ry="6" fill="#c98a5e" transform="rotate(18 97 34)" />
      <path d="M82 16l4-7 4 8" fill="#b06a3b" />
      <path d="M92 15l5-6 3 8" fill="#b06a3b" />
      <circle cx="86" cy="24" r="2.1" fill="#3b2f2a" />
      <circle cx="99" cy="33" r="1.2" fill="#8a5533" />
      <path d="M89 22c2-1 4-1 6 0" stroke="#6e3f22" strokeWidth="2" strokeLinecap="round" fill="none" />
    </Art>
  );
}

export function Sheep(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <rect x="40" y="70" width="7" height="18" rx="3" fill="#6b5a4b" />
      <rect x="62" y="70" width="7" height="18" rx="3" fill="#6b5a4b" />
      <rect x="40" y="81" width="7" height="6" rx="3" fill="#4b3f34" />
      <rect x="62" y="81" width="7" height="6" rx="3" fill="#4b3f34" />
      <circle cx="43" cy="50" r="16" fill="#fff8ee" />
      <circle cx="58" cy="44" r="15" fill="#fff8ee" />
      <circle cx="72" cy="52" r="13" fill="#fff8ee" />
      <circle cx="55" cy="62" r="15" fill="#fff8ee" />
      <circle cx="40" cy="63" r="12" fill="#fff8ee" />
      <circle cx="68" cy="64" r="12" fill="#fff8ee" />
      <ellipse cx="87" cy="50" rx="11" ry="10" fill="#6b5a4b" />
      <ellipse cx="78" cy="43" rx="6" ry="4" fill="#6b5a4b" transform="rotate(-28 78 43)" />
      <ellipse cx="96" cy="44" rx="5.5" ry="4" fill="#6b5a4b" transform="rotate(24 96 44)" />
      <ellipse cx="91" cy="56" rx="6" ry="4.5" fill="#8b7a68" />
      <circle cx="84" cy="48" r="1.8" fill="#fffaf3" />
      <circle cx="93" cy="48" r="1.8" fill="#fffaf3" />
      <circle cx="84" cy="48" r="0.9" fill="#2f2a24" />
      <circle cx="93" cy="48" r="0.9" fill="#2f2a24" />
    </Art>
  );
}

export function Goat(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <rect x="38" y="70" width="6" height="18" rx="3" fill="#d9cdb8" />
      <rect x="50" y="71" width="6" height="17" rx="3" fill="#d9cdb8" />
      <rect x="62" y="71" width="6" height="17" rx="3" fill="#d9cdb8" />
      <rect x="73" y="70" width="6" height="18" rx="3" fill="#d9cdb8" />
      <rect x="38" y="82" width="6" height="5" rx="2" fill="#6b5a4b" />
      <rect x="50" y="82" width="6" height="5" rx="2" fill="#6b5a4b" />
      <rect x="62" y="82" width="6" height="5" rx="2" fill="#6b5a4b" />
      <rect x="73" y="82" width="6" height="5" rx="2" fill="#6b5a4b" />
      <path d="M28 48c-5 6-4 12 0 16" stroke="#cfc0a8" strokeWidth="4" strokeLinecap="round" fill="none" />
      <ellipse cx="55" cy="59" rx="26" ry="16" fill="#ece4d6" />
      <ellipse cx="80" cy="46" rx="11" ry="10" fill="#ece4d6" />
      <path d="M75 37c-3-8 0-13 5-14-1 5 0 8 2 11z" fill="#b8a78f" />
      <path d="M88 37c3-8 0-13-5-14 1 5 0 8-2 11z" fill="#b8a78f" />
      <path d="M86 56l3 9-6-3z" fill="#d9cdb8" />
      <ellipse cx="71" cy="40" rx="5.5" ry="4" fill="#ece4d6" transform="rotate(-30 71 40)" />
      <ellipse cx="92" cy="42" rx="5" ry="3.5" fill="#ece4d6" transform="rotate(26 92 42)" />
      <ellipse cx="93" cy="51" rx="5.5" ry="4" fill="#dccfbb" />
      <circle cx="80" cy="45" r="1.9" fill="#3b2f2a" />
      <circle cx="89" cy="45" r="1.9" fill="#3b2f2a" />
      <circle cx="94" cy="50" r="1.1" fill="#a8947a" />
    </Art>
  );
}

export function Dog(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <rect x="36" y="68" width="7" height="20" rx="3" fill="#b87a3f" />
      <rect x="49" y="69" width="7" height="19" rx="3" fill="#b87a3f" />
      <rect x="62" y="69" width="7" height="19" rx="3" fill="#b87a3f" />
      <rect x="74" y="68" width="7" height="20" rx="3" fill="#b87a3f" />
      <rect x="36" y="83" width="7" height="6" rx="3" fill="#6b4423" />
      <rect x="49" y="83" width="7" height="6" rx="3" fill="#6b4423" />
      <rect x="62" y="83" width="7" height="6" rx="3" fill="#6b4423" />
      <rect x="74" y="83" width="7" height="6" rx="3" fill="#6b4423" />
      <path d="M28 52c-8-6-11-14-9-22 5 4 9 8 11 14" fill="#b87a3f" />
      <ellipse cx="55" cy="59" rx="26" ry="16" fill="#d99a5b" />
      <ellipse cx="52" cy="62" rx="14" ry="9" fill="#eab77f" opacity="0.7" />
      <rect x="63" y="47" width="18" height="6" rx="3" fill="#d94f3d" />
      <circle cx="72" cy="53" r="3" fill="#f2c14e" />
      <circle cx="82" cy="45" r="14" fill="#d99a5b" />
      <path d="M70 34c-7 2-9 12-4 19 3 4 8 3 8-2 0-6-1-11-4-17z" fill="#b87a3f" />
      <ellipse cx="92" cy="52" rx="10" ry="8" fill="#f0d3b0" />
      <ellipse cx="99" cy="50" rx="4" ry="3" fill="#3b2f2a" />
      <circle cx="85" cy="42" r="2.2" fill="#3b2f2a" />
      <circle cx="83" cy="41" r="0.8" fill="#fff" />
      <path d="M92 58c2 3 5 3 7 0" stroke="#8a5533" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M94 64c2 4 7 4 9 0" stroke="#e8735f" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </Art>
  );
}

export function Chicken(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <path d="M42 60c-9-3-14-10-16-19 8 1 15 5 20 11z" fill="#efe8db" />
      <path d="M44 64c-11 1-19-3-24-11 9-3 17-1 24 3z" fill="#e4dccb" />
      <ellipse cx="60" cy="60" rx="24" ry="19" fill="#fffdf8" />
      <ellipse cx="58" cy="62" rx="13" ry="11" fill="#f2ebdf" />
      <circle cx="79" cy="41" r="12.5" fill="#fffdf8" />
      <path d="M71 30c1-6 4-9 6-9s3 4 1 9z" fill="#e94b3c" />
      <path d="M78 29c1-6 4-9 6-9s3 4 1 9z" fill="#d93b2c" />
      <path d="M91 41l9 4-9 4z" fill="#f6b73c" />
      <ellipse cx="87" cy="51" rx="4" ry="5" fill="#e94b3c" />
      <circle cx="83" cy="39" r="2" fill="#3b2f2a" />
      <path d="M75 45c-2 2-2 4 0 6" stroke="#e8dccb" strokeWidth="1.6" fill="none" />
      <path d="M53 78v12" stroke="#f2a33c" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M65 78v12" stroke="#f2a33c" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M49 90h9M61 90h9" stroke="#f2a33c" strokeWidth="3" strokeLinecap="round" />
    </Art>
  );
}

export function Rooster(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <path d="M44 58c-11-6-17-17-18-30 10 6 17 15 20 25z" fill="#2f8f7b" />
      <path d="M42 62c-13-2-22-11-25-24 12 3 21 11 25 21z" fill="#3aa88f" />
      <path d="M45 66c-13 2-23-4-28-16 12-1 22 5 27 13z" fill="#1f7a68" />
      <ellipse cx="63" cy="62" rx="23" ry="18" fill="#c0563a" />
      <ellipse cx="60" cy="64" rx="12" ry="10" fill="#a8432c" />
      <circle cx="80" cy="40" r="12" fill="#c0563a" />
      <path d="M71 29c1-7 5-10 7-9s2 5 0 10z" fill="#e94b3c" />
      <path d="M79 28c1-7 5-10 7-9s2 5 0 10z" fill="#d93b2c" />
      <path d="M86 26c2-5 6-7 8-5s0 6-3 9z" fill="#e94b3c" />
      <path d="M92 40l9 4-9 4z" fill="#f2b134" />
      <ellipse cx="88" cy="51" rx="4.5" ry="6" fill="#e94b3c" />
      <circle cx="84" cy="38" r="2.1" fill="#3b2f2a" />
      <path d="M71 30c3-2 6-2 8-1" stroke="#f2b134" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M66 79v11" stroke="#f2a33c" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M76 79v11" stroke="#f2a33c" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M61 90h10M71 90h10" stroke="#f2a33c" strokeWidth="3" strokeLinecap="round" />
    </Art>
  );
}

export function Chick(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <ellipse cx="60" cy="66" rx="23" ry="19" fill="#ffd93d" />
      <ellipse cx="55" cy="67" rx="12" ry="10" fill="#f5c518" />
      <circle cx="74" cy="44" r="14" fill="#ffd93d" />
      <path d="M70 31l3-6 3 6z" fill="#f5c518" />
      <path d="M85 44l8 4-8 4z" fill="#f2a33c" />
      <circle cx="78" cy="41" r="2" fill="#3b2f2a" />
      <circle cx="78" cy="40.5" r="0.7" fill="#fff" />
      <ellipse cx="63" cy="56" rx="7" ry="10" fill="#f5c518" opacity="0.75" transform="rotate(18 63 56)" />
      <path d="M53 83v8M67 83v8" stroke="#f2a33c" strokeWidth="3" strokeLinecap="round" />
      <path d="M49 92h8M63 92h8" stroke="#f2a33c" strokeWidth="2.8" strokeLinecap="round" />
    </Art>
  );
}

export function Duck(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <path d="M32 62c-8 0-14 3-17 8 6 4 13 4 20 1z" fill="#efe6d4" />
      <ellipse cx="58" cy="63" rx="27" ry="18" fill="#f7f1e4" />
      <path d="M50 56c9-4 19-1 22 6 2 6-4 11-12 10-9-1-15-9-10-16z" fill="#efe6d4" />
      <path d="M73 49c4-6 8-10 8-16l15 6c-3 8-8 14-13 19z" fill="#f7f1e4" />
      <circle cx="86" cy="35" r="12" fill="#2f8f5b" />
      <path d="M97 33c6 1 10 3 10 5s-4 4-10 3z" fill="#f2a33c" />
      <circle cx="88" cy="32" r="2" fill="#3b2f2a" />
      <circle cx="88" cy="31.5" r="0.7" fill="#fff" />
      <path d="M94 28c1-3 3-4 4-3" stroke="#2f8f5b" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M55 81v5h8" stroke="#f2a33c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M69 81v5h8" stroke="#f2a33c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </Art>
  );
}

export function Turkey(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <g fill="#a8663a">
        <path d="M46 52c-14-4-22-16-22-30 10 8 16 18 18 28z" />
        <path d="M48 56c-16 0-27-8-31-22 11 4 21 12 25 18z" />
        <path d="M49 62c-16 4-29-2-36-15 12 1 24 7 29 12z" />
      </g>
      <g fill="#c98a52">
        <path d="M52 50c-9-6-13-16-11-26 7 7 10 16 10 23z" />
        <path d="M54 58c-11 3-20-2-24-11 9 1 16 6 20 8z" />
      </g>
      <ellipse cx="64" cy="62" rx="24" ry="19" fill="#7a4a2b" />
      <ellipse cx="62" cy="64" rx="13" ry="10" fill="#633a21" />
      <path d="M76 48c2-9 8-14 13-14-1 6-4 10-8 13z" fill="#7a4a2b" />
      <circle cx="88" cy="34" r="8" fill="#8a5533" />
      <path d="M94 34l6 3-6 3z" fill="#f2a33c" />
      <path d="M86 42c-1 5 1 8 4 9 1-4 0-7-2-9z" fill="#d94f3d" />
      <circle cx="90" cy="32" r="1.7" fill="#3b2f2a" />
      <path d="M86 43c3 3 3 6 1 9" stroke="#d94f3d" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M56 81v9M70 81v9" stroke="#f2a33c" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M51 90h10M65 90h10" stroke="#f2a33c" strokeWidth="3" strokeLinecap="round" />
    </Art>
  );
}

export function Rabbit(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props}>
      <circle cx="34" cy="58" r="9" fill="#fffaf5" />
      <ellipse cx="56" cy="66" rx="25" ry="18" fill="#fdf7f2" />
      <ellipse cx="52" cy="68" rx="12" ry="9" fill="#f2e9e0" />
      <ellipse cx="74" cy="62" rx="11" ry="8" fill="#fdf7f2" />
      <ellipse cx="82" cy="55" rx="8" ry="6" fill="#fdf7f2" />
      <circle cx="84" cy="46" r="13" fill="#fdf7f2" />
      <ellipse cx="79" cy="25" rx="6" ry="15" fill="#fdf7f2" transform="rotate(-8 79 25)" />
      <ellipse cx="92" cy="24" rx="6" ry="15" fill="#fdf7f2" transform="rotate(10 92 24)" />
      <ellipse cx="79" cy="25" rx="3" ry="10" fill="#f7bcc4" transform="rotate(-8 79 25)" />
      <ellipse cx="92" cy="24" rx="3" ry="10" fill="#f7bcc4" transform="rotate(10 92 24)" />
      <circle cx="80" cy="44" r="2.1" fill="#3b2f2a" />
      <circle cx="89" cy="44" r="2.1" fill="#3b2f2a" />
      <path d="M84 50l3 2 3-2" fill="#f2919e" />
      <path d="M85 52v2M88 52v2" stroke="#d97f8c" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M74 56l-9-3M74 59l-9 2" stroke="#e6d8cc" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="50" cy="84" rx="9" ry="5" fill="#f2e9e0" />
      <ellipse cx="68" cy="84" rx="9" ry="5" fill="#f2e9e0" />
    </Art>
  );
}

export function Fish(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props} noShadow>
      <path d="M34 60c8-13 22-21 40-21 14 0 25 5 31 12-6 10-18 16-33 16-15 0-28-3-38-7z" fill="#f28b30" />
      <path d="M36 60c-8-6-14-13-17-21 9 0 17 5 23 13z" fill="#e2762a" />
      <path d="M62 45c-3-8-2-14 3-19 5 6 6 13 4 18z" fill="#ffb45c" />
      <path d="M63 68c-3 7-2 13 3 18 5-6 6-13 4-18z" fill="#ffb45c" />
      <path d="M78 59c8 1 14 5 17 11-7 3-15 1-20-3z" fill="#ffcf94" />
      <circle cx="88" cy="54" r="4.6" fill="#fff8ee" />
      <circle cx="89" cy="54" r="2.4" fill="#3b2f2a" />
      <path d="M97 62c2 1 4 2 5 3" stroke="#b85a1c" strokeWidth="2" strokeLinecap="round" fill="none" />
      <g stroke="#ffd9a8" strokeWidth="1.6" fill="none" opacity="0.8">
        <path d="M56 56c4-3 8-3 12 0M52 63c4-3 8-3 12 0M60 48c4-3 8-3 11 0" />
      </g>
    </Art>
  );
}

export function Bee(props: SVGProps<SVGSVGElement>) {
  return (
    <Art {...props} noShadow>
      <ellipse cx="52" cy="40" rx="16" ry="11" fill="#ffffff" opacity="0.75" transform="rotate(-24 52 40)" />
      <ellipse cx="70" cy="38" rx="14" ry="10" fill="#ffffff" opacity="0.6" transform="rotate(18 70 38)" />
      <ellipse cx="58" cy="62" rx="25" ry="17" fill="#ffd23f" />
      <path d="M46 50c-3 8-2 17 2 24" stroke="#3b3b3b" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M61 47c-3 9-2 19 2 26" stroke="#3b3b3b" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M76 49c-3 8-2 16 1 22" stroke="#3b3b3b" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="84" cy="56" r="11" fill="#3b3b3b" />
      <circle cx="87" cy="53" r="3.4" fill="#fff8ee" />
      <circle cx="88" cy="53" r="1.8" fill="#2b2b2b" />
      <path d="M78 47c-2-5-1-9 2-11M86 45c0-5 2-8 5-9" stroke="#3b3b3b" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M33 62c-5 1-8 3-9 6 4 2 8 1 11-2z" fill="#ffb800" />
      <path d="M47 66c3 4 3 8 1 11" stroke="#ffb800" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </Art>
  );
}
