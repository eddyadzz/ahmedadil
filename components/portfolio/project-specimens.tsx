'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MoveHorizontal } from 'lucide-react';
import type {
  CanvasSpecimen,
  DigitalProductSpecimen,
  JerseyColorway,
  LogoSpecimen,
  PortfolioProject,
  VectorSpecimen,
} from '@/lib/types';
import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/* 1. CUSTOM JERSEY STUDIO SPECIMEN (Interactive Colorway Switcher)           */
/* -------------------------------------------------------------------------- */

function JerseySpecimen({
  colorways,
  interactive = true,
}: {
  colorways: JerseyColorway[];
  interactive?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const kit = colorways[activeIndex] ?? colorways[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#16191A] p-6 sm:p-8">
      {/* Subtle overhead gallery spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 24%, rgba(255,255,255,0.08) 0%, rgba(13,16,16,0) 64%)',
        }}
        aria-hidden
      />

      {/* Top studio spec bar */}
      <div className="relative z-10 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
        <span>{kit.club}</span>
        <span>{kit.name}</span>
      </div>

      {/* Bespoke architectural jersey flat-lay SVG */}
      <div className="relative z-10 mx-auto my-4 flex w-full max-w-[270px] flex-1 items-center justify-center">
        <svg
          viewBox="0 0 320 360"
          className="h-auto w-full drop-shadow-[0_24px_34px_rgba(0,0,0,0.48)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          role="img"
          aria-label={`${kit.club} ${kit.name} custom futsal jersey artwork`}
        >
          <defs>
            <clipPath id={`jersey-clip-${kit.club}-${activeIndex}`}>
              <path d="M108 32 L132 24 C144 42 176 42 188 24 L212 32 L286 78 L262 146 L232 132 L232 332 L88 332 L88 132 L58 146 L34 78 Z" />
            </clipPath>
            <linearGradient
              id={`fabric-sheen-${activeIndex}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {/* Base jersey silhouette */}
          <path
            d="M108 32 L132 24 C144 42 176 42 188 24 L212 32 L286 78 L262 146 L232 132 L232 332 L88 332 L88 132 L58 146 L34 78 Z"
            fill={kit.body}
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.2"
          />

          {/* Pattern layer clipped inside silhouette */}
          <g clipPath={`url(#jersey-clip-${kit.club}-${activeIndex})`}>
            {kit.pattern === 'topographic' && (
              <g fill="none" stroke={kit.accent} strokeOpacity="0.55">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <path
                    key={i}
                    d={`M 30 ${150 + i * 24} Q 110 ${125 + i * 20} 175 ${158 + i * 22} T 300 ${145 + i * 24}`}
                    strokeWidth={i % 2 === 0 ? '1.8' : '0.9'}
                  />
                ))}
                <circle
                  cx="228"
                  cy="245"
                  r="76"
                  strokeWidth="1.2"
                  strokeOpacity="0.35"
                />
                <circle
                  cx="228"
                  cy="245"
                  r="52"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                />
              </g>
            )}

            {kit.pattern === 'diagonal' && (
              <g>
                {[-40, 20, 80, 140, 200].map((offset, idx) => (
                  <polygon
                    key={offset}
                    points={`${offset},340 ${offset + 38},340 ${offset + 170},20 ${offset + 132},20`}
                    fill={kit.accent}
                    fillOpacity={idx % 2 === 0 ? '0.16' : '0.07'}
                  />
                ))}
              </g>
            )}

            {kit.pattern === 'chevron' && (
              <g fill="none" stroke={kit.accent} strokeOpacity="0.42">
                {[110, 142, 174, 206, 238, 270].map((y, idx) => (
                  <path
                    key={y}
                    d={`M 60 ${y} L 160 ${y + 38} L 260 ${y}`}
                    strokeWidth={idx === 1 ? '4' : '1.4'}
                  />
                ))}
              </g>
            )}

            {/* Sleeve cuff trim */}
            <path
              d="M36 74 L63 149"
              stroke={kit.trim}
              strokeWidth="7"
              strokeOpacity="0.9"
            />
            <path
              d="M284 74 L257 149"
              stroke={kit.trim}
              strokeWidth="7"
              strokeOpacity="0.9"
            />

            {/* Side seam tailoring lines */}
            <line
              x1="96"
              y1="132"
              x2="96"
              y2="332"
              stroke={kit.accent}
              strokeWidth="2.5"
              strokeOpacity="0.65"
            />
            <line
              x1="224"
              y1="132"
              x2="224"
              y2="332"
              stroke={kit.accent}
              strokeWidth="2.5"
              strokeOpacity="0.65"
            />

            {/* Fabric light/shadow gradient */}
            <rect
              x="0"
              y="0"
              width="320"
              height="360"
              fill={`url(#fabric-sheen-${activeIndex})`}
            />
          </g>

          {/* Ribbed V-Collar */}
          <path
            d="M126 26 C140 50 180 50 194 26 L186 22 C174 40 146 40 134 22 Z"
            fill={kit.trim}
          />
          <path
            d="M132 25 C144 43 176 43 188 25"
            fill="none"
            stroke={kit.accent}
            strokeWidth="2.2"
          />

          {/* Club geometric crest (left chest) */}
          <g transform="translate(186, 88)">
            <path
              d="M12 0 L24 5 L22 20 L12 27 L2 20 L0 5 Z"
              fill={kit.accent}
              stroke={kit.trim}
              strokeWidth="1.2"
            />
            <path
              d="M6 11 L18 11 M12 5 L12 20"
              stroke={kit.trim}
              strokeWidth="1.4"
            />
          </g>

          {/* Studio maker mark (right chest) */}
          <g transform="translate(110, 96)">
            <line x1="0" y1="0" x2="18" y2="0" stroke={kit.ink} strokeWidth="2" />
            <line
              x1="0"
              y1="6"
              x2="12"
              y2="6"
              stroke={kit.ink}
              strokeWidth="1.2"
              strokeOpacity="0.7"
            />
          </g>

          {/* Chest Sponsor Wordmark */}
          <text
            x="160"
            y="162"
            textAnchor="middle"
            fill={kit.ink}
            fillOpacity="0.9"
            fontSize="11"
            letterSpacing="4.5"
            fontFamily="var(--font-mono), monospace"
          >
            ATOLL · LINE
          </text>

          {/* Squad Number */}
          <text
            x="160"
            y="246"
            textAnchor="middle"
            fill={kit.ink}
            fontSize="66"
            fontFamily="var(--font-display), Georgia, serif"
            letterSpacing="-2"
          >
            {kit.number}
          </text>

          {/* Hem woven authenticity tag */}
          <rect
            x="198"
            y="314"
            width="20"
            height="7"
            fill={kit.trim}
            fillOpacity="0.75"
          />
        </svg>
      </div>

      {/* Bottom colorway swatch switcher */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-ink-muted">
          {colorways.length} Kit Editions
        </span>
        {interactive && colorways.length > 1 && (
          <div
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {colorways.map((cw, idx) => (
              <button
                key={cw.name}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                aria-label={`Switch jersey to ${cw.name}`}
                title={cw.name}
                className={cn(
                  'h-4 w-4 rounded-full border transition-transform',
                  activeIndex === idx
                    ? 'scale-110 border-white ring-1 ring-white/50 ring-offset-2 ring-offset-[#16191A]'
                    : 'border-white/30 opacity-70 hover:opacity-100'
                )}
                style={{ backgroundColor: cw.body }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. LOGO & BRAND IDENTITY SPECIMEN BOARD                                    */
/* -------------------------------------------------------------------------- */

function LogoSpecimenView({ data }: { data: LogoSpecimen }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-7 sm:p-9"
      style={{ backgroundColor: data.bg, color: data.fg }}
    >
      {/* Subtle geometric construction grid revealed on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          backgroundImage: `linear-gradient(to right, ${data.fg}10 1px, transparent 1px), linear-gradient(to bottom, ${data.fg}10 1px, transparent 1px)`,
          backgroundSize: '36px 36px',
        }}
        aria-hidden
      />

      <div className="relative z-10 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.2em] opacity-60">
        <span>IDENTITY SPECIMEN</span>
        <span>{data.typefaceNote}</span>
      </div>

      {/* Central tactile emblem + typographic lockup */}
      <div className="relative z-10 my-8 flex flex-col items-center justify-center text-center">
        <div
          className="relative flex h-24 w-24 items-center justify-center border transition-transform duration-700 ease-out group-hover:scale-105 sm:h-28 sm:w-28"
          style={{ borderColor: `${data.fg}28` }}
        >
          <span
            className="pointer-events-none absolute inset-2 border"
            style={{ borderColor: `${data.fg}16` }}
            aria-hidden
          />
          <span className="font-display text-6xl italic leading-none sm:text-7xl">
            {data.monogram}
          </span>
        </div>

        <p className="mt-6 font-display text-3xl tracking-[0.16em] sm:text-4xl">
          {data.wordmark}
        </p>
        <p className="mt-2 font-mono-meta text-[10px] uppercase tracking-[0.26em] opacity-65">
          {data.submark}
        </p>
      </div>

      {/* Brand palette bar */}
      <div className="relative z-10 flex items-center justify-between border-t pt-4" style={{ borderColor: `${data.fg}18` }}>
        <div className="flex items-center gap-1.5">
          {data.palette.map((hex) => (
            <span
              key={hex}
              className="h-3.5 w-6 border border-black/10"
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
        <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] opacity-60">
          MARK · PRINT · PACKAGING
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. CANVAS & PRINT GALLERY WALL SPECIMEN                                    */
/* -------------------------------------------------------------------------- */

function CanvasSpecimenView({ data }: { data: CanvasSpecimen }) {
  const [deep, mid, mist, sand] = data.palette;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-7 sm:p-10"
      style={{ backgroundColor: data.wallBg }}
    >
      {/* Natural diagonal sunlight wash across gallery wall */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 48%, rgba(20,22,22,0.08) 100%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#353736]">
        <span>{data.edition}</span>
        <span>{data.dimensions}</span>
      </div>

      {/* Oak float-framed abstract atoll canvas */}
      <div className="relative z-10 mx-auto my-6 w-full max-w-[240px] transition-transform duration-700 ease-out group-hover:-translate-y-1">
        <div className="bg-[#C9B396] p-[8px] shadow-[0_26px_44px_-14px_rgba(20,18,14,0.38)]">
          <div className="bg-[#1B1C1B] p-[2px]">
            <svg
              viewBox="0 0 240 310"
              className="block h-auto w-full"
              role="img"
              aria-label="Framed abstract Maldivian atoll bathymetry canvas print"
            >
              <rect width="240" height="310" fill={sand} />
              {/* Organic layered lagoon & reef contours */}
              <path
                d="M-10 215 C 45 190, 95 235, 150 205 C 195 180, 225 198, 255 185 L 255 320 L -10 320 Z"
                fill={mist}
              />
              <path
                d="M-10 248 C 58 228, 118 265, 178 235 C 212 218, 232 225, 255 215 L 255 320 L -10 320 Z"
                fill={mid}
              />
              <path
                d="M-10 278 C 68 262, 130 288, 198 268 C 224 260, 240 264, 255 258 L 255 320 L -10 320 Z"
                fill={deep}
              />
              {/* Aerial sandbank oval & fine contour rings */}
              <ellipse
                cx="126"
                cy="118"
                rx="64"
                ry="44"
                transform="rotate(-16 126 118)"
                fill={mid}
                fillOpacity="0.16"
              />
              <ellipse
                cx="126"
                cy="118"
                rx="46"
                ry="28"
                transform="rotate(-16 126 118)"
                fill="none"
                stroke={deep}
                strokeOpacity="0.45"
                strokeWidth="0.9"
              />
              <ellipse
                cx="126"
                cy="118"
                rx="28"
                ry="15"
                transform="rotate(-16 126 118)"
                fill={sand}
                stroke={deep}
                strokeOpacity="0.65"
                strokeWidth="0.9"
              />
              {/* Fine linen grain lines */}
              <line
                x1="28"
                y1="52"
                x2="86"
                y2="52"
                stroke={deep}
                strokeOpacity="0.3"
                strokeWidth="0.7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Museum wall plaque */}
      <div className="relative z-10 flex items-center justify-between border-t border-black/10 pt-3 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#3F4140]">
        <span>{data.medium}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. VECTORIZATION BEFORE / AFTER INTERACTIVE SLIDER                         */
/* -------------------------------------------------------------------------- */

function HeritageEmblem({ crisp }: { crisp: boolean }) {
  return (
    <svg
      viewBox="0 0 260 190"
      className={cn(
        'h-auto w-[210px] sm:w-[240px]',
        !crisp && 'blur-[1.6px] contrast-75 opacity-70'
      )}
      role="img"
      aria-label={
        crisp
          ? 'Rebuilt crisp geometric vector crest'
          : 'Original faded 1994 raster scan emblem'
      }
    >
      {/* Outer compass ring */}
      <circle
        cx="130"
        cy="86"
        r="54"
        fill="none"
        stroke="currentColor"
        strokeWidth={crisp ? '1.8' : '3.2'}
        strokeDasharray={crisp ? undefined : '4 2'}
      />
      <circle
        cx="130"
        cy="86"
        r="45"
        fill="none"
        stroke="currentColor"
        strokeWidth={crisp ? '0.9' : '1.8'}
        strokeOpacity="0.6"
      />
      {/* Maritime sail & geometric wave crest */}
      <path
        d="M130 42 L156 102 L130 94 L104 102 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={crisp ? '1.8' : '3'}
        strokeLinejoin="miter"
      />
      <line
        x1="130"
        y1="42"
        x2="130"
        y2="112"
        stroke="currentColor"
        strokeWidth={crisp ? '1.3' : '2.4'}
      />
      <path
        d="M96 112 Q113 104 130 112 T164 112"
        fill="none"
        stroke="currentColor"
        strokeWidth={crisp ? '1.8' : '2.8'}
      />

      {/* Precision Bezier anchor nodes shown only on crisp vector side */}
      {crisp && (
        <g>
          <line
            x1="130"
            y1="24"
            x2="130"
            y2="148"
            stroke="#3CA3AD"
            strokeWidth="0.6"
            strokeDasharray="2 3"
          />
          <line
            x1="68"
            y1="86"
            x2="192"
            y2="86"
            stroke="#3CA3AD"
            strokeWidth="0.6"
            strokeDasharray="2 3"
          />
          {[
            [130, 42],
            [156, 102],
            [104, 102],
            [130, 94],
            [76, 86],
            [184, 86],
          ].map(([cx, cy]) => (
            <rect
              key={`${cx}-${cy}`}
              x={cx - 2.5}
              y={cy - 2.5}
              width="5"
              height="5"
              fill="#0D1010"
              stroke="#57C5CF"
              strokeWidth="1.2"
            />
          ))}
        </g>
      )}

      <text
        x="130"
        y="164"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11"
        letterSpacing="4"
        fontFamily="var(--font-mono), monospace"
      >
        MALÉ TRADERS
      </text>
      <text
        x="130"
        y="179"
        textAnchor="middle"
        fill="currentColor"
        fillOpacity="0.6"
        fontSize="8"
        letterSpacing="3"
        fontFamily="var(--font-mono), monospace"
      >
        EST. 1994
      </text>
    </svg>
  );
}

function VectorizationSpecimen({ data }: { data: VectorSpecimen }) {
  const [split, setSplit] = useState(52);

  return (
    <div
      className="relative flex h-full w-full select-none flex-col justify-between overflow-hidden bg-[#131718] p-6 sm:p-8"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header labels */}
      <div className="relative z-20 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.18em]">
        <span className="text-ink-foreground/75">{data.sourceLabel}</span>
        <span className="text-[#8CE0E8]">{data.rebuiltLabel}</span>
      </div>

      {/* Comparison Stage */}
      <div className="relative my-4 flex min-h-[215px] flex-1 items-center justify-center overflow-hidden border border-white/10">
        {/* LEFT LAYER: Weathered 1994 Raster Scan */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-[#D6CFC2] text-[#3A352D]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(58,53,45,0.14) 1px, transparent 0)',
            backgroundSize: '4px 4px',
          }}
        >
          <HeritageEmblem crisp={false} />
        </div>

        {/* RIGHT LAYER: Rebuilt Crisp Vector Master */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-[#0F1314] text-[#F4F2EC]"
          style={{
            clipPath: `inset(0 0 0 ${split}%)`,
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <HeritageEmblem crisp />
        </div>

        {/* Vertical divider handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[#8CE0E8]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2px] border border-[#8CE0E8] bg-[#0D1010] text-[#8CE0E8] shadow-lg">
            <MoveHorizontal className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Accessible range input covering the stage for smooth mouse/touch/keyboard scrubbing */}
        <input
          type="range"
          min={12}
          max={88}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare original raster scan with rebuilt vector artwork"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Footer note */}
      <div className="relative z-20 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.16em] text-ink-foreground/70">
        <span>Drag to inspect paths</span>
        <span>{data.anchorCount}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. DIGITAL PRODUCTS & WEBSITES ARCHITECTURAL FRAME                         */
/* -------------------------------------------------------------------------- */

function DigitalProductSpecimenView({ data }: { data: DigitalProductSpecimen }) {
  const isEditorial = data.mode === 'editorial';

  return (
    <div
      className={cn(
        'relative flex h-full w-full flex-col justify-between overflow-hidden p-6 sm:p-8',
        isEditorial ? 'bg-[#1D1F20]' : 'bg-[#131718]'
      )}
    >
      <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
        <span>{data.appName}</span>
        <span>{data.summaryMetric}</span>
      </div>

      {/* Minimalist 1px browser/application frame */}
      <div
        className={cn(
          'my-5 flex-1 overflow-hidden border shadow-[0_24px_40px_-16px_rgba(0,0,0,0.65)] transition-transform duration-700 ease-out group-hover:-translate-y-1',
          isEditorial
            ? 'border-black/15 bg-[#F5F3EE] text-[#151818]'
            : 'border-white/12 bg-[#0B0E0F] text-[#F2F0EA]'
        )}
      >
        {/* Architectural window chrome */}
        <div
          className={cn(
            'flex items-center justify-between border-b px-4 py-2.5',
            isEditorial ? 'border-black/10' : 'border-white/10'
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-current opacity-20" />
            <span className="h-2 w-2 rounded-full bg-current opacity-20" />
            <span className="h-2 w-2 rounded-full bg-current opacity-20" />
          </div>
          <span className="font-mono-meta text-[10px] opacity-55">
            {data.urlBar}
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: data.accent }}
          />
        </div>

        {/* Viewport interior */}
        {isEditorial ? (
          <div className="p-5 sm:p-6">
            <div className="grid grid-cols-12 items-end gap-4 border-b border-black/10 pb-5">
              <div className="col-span-8">
                <p className="font-mono-meta text-[9px] uppercase tracking-[0.2em] opacity-55">
                  ARCHITECTURE & INTERIORS
                </p>
                <p className="mt-1.5 font-display text-2xl leading-none tracking-tight sm:text-3xl">
                  Light, proportion, quiet spaces.
                </p>
              </div>
              <div className="col-span-4 text-right font-mono-meta text-[9px] uppercase tracking-[0.16em] opacity-55">
                MALÉ · 2025
              </div>
            </div>
            <div className="mt-4 grid grid-cols-12 gap-3">
              <div className="col-span-5 h-24 bg-[#DFDBD1] p-3">
                <span className="font-mono-meta text-[8px] uppercase tracking-[0.18em] opacity-55">
                  01 · VILLA PAVILION
                </span>
              </div>
              <div className="col-span-7 flex flex-col justify-between bg-[#1A1D1D] p-3 text-[#F4F2EC]">
                <span className="font-mono-meta text-[8px] uppercase tracking-[0.18em] opacity-60">
                  02 · MONOGRAPH SERIES
                </span>
                <span className="font-display text-lg leading-tight">
                  Editorial grid with instant CMS publishing
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-white/8">
            <div className="flex items-center justify-between px-4 py-3 sm:px-5">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                ACTIVE WORKFLOWS
              </span>
              <span
                className="font-mono-meta text-[10px] uppercase tracking-[0.16em]"
                style={{ color: '#83D1D8' }}
              >
                SYNCED
              </span>
            </div>
            {data.rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-ink-foreground sm:text-[13px]">
                    {row.label}
                  </p>
                  <p className="mt-0.5 truncate font-mono-meta text-[10px] text-ink-muted">
                    {row.meta}
                  </p>
                </div>
                <span className="shrink-0 border border-white/12 px-2 py-0.5 font-mono-meta text-[9px] uppercase tracking-[0.14em] text-ink-foreground/80">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.18em] text-ink-muted">
        <span>NEXT.JS · TYPESCRIPT</span>
        <span>PRODUCTION BUILD</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* UNIFIED DISPATCHER (Also supports CMS image URL overrides)                 */
/* -------------------------------------------------------------------------- */

export function ProjectSpecimen({
  project,
  interactive = true,
}: {
  project: PortfolioProject;
  interactive?: boolean;
}) {
  if (project.image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-ink-surface">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  switch (project.presentation.type) {
    case 'jersey':
      return (
        <JerseySpecimen
          colorways={project.presentation.data.colorways}
          interactive={interactive}
        />
      );
    case 'logo':
      return <LogoSpecimenView data={project.presentation.data} />;
    case 'canvas':
      return <CanvasSpecimenView data={project.presentation.data} />;
    case 'vectorization':
      return <VectorizationSpecimen data={project.presentation.data} />;
    case 'digital':
      return <DigitalProductSpecimenView data={project.presentation.data} />;
  }
}
