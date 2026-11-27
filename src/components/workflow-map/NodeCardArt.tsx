import { useId } from 'react';
import type { NodeVariant } from '../../types/workflow';
import { ART_HEIGHT, ART_ORB, ART_PORT_Y, ART_WIDTH } from './geometry';

/**
 * Folder-tab silhouette: rounded top-left corner, a short flat tab, one smooth S-curve step down into
 * the main top edge, then rounded corners all round. Drawn in a 220 x 170 box.
 */
const SHAPE =
  'M16 0H48C72 0 80 24 106 24H202A18 18 0 0 1 220 42V152A18 18 0 0 1 202 170H18A18 18 0 0 1 0 152V16A16 16 0 0 1 16 0Z';

interface StopProps {
  offset: number | string;
  /** A CSS color-channel token such as --flow-violet-rgb. */
  token: string;
  opacity: number;
}

function Stop({ offset, token, opacity }: StopProps) {
  return <stop offset={offset} style={{ stopColor: `rgb(var(${token}))`, stopOpacity: opacity }} />;
}

interface Glow {
  base: number;
  blue: number;
  violet: number;
  stroke: number;
}

// Strength of the base fill and of the violet/blue glow along the bottom edge.
const GLOW: Record<Exclude<NodeVariant, 'highlight'>, Glow> = {
  default: { base: 0.9, blue: 0.6, violet: 0.42, stroke: 0.24 },
  classification: { base: 0.9, blue: 0.52, violet: 0.55, stroke: 0.24 },
  terminal: { base: 0.86, blue: 0.38, violet: 0.24, stroke: 0.18 },
};

interface NodeCardArtProps {
  variant: NodeVariant;
  /** The highlighted card shows a toggle button where the orb would be. */
  showOrb: boolean;
}

/** Everything painted behind a card's text: fill, glow, strokes, orb and the two connector ports. */
export function NodeCardArt({ variant, showOrb }: NodeCardArtProps) {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `${uid}-${name}`;
  const highlight = variant === 'highlight';
  const glow = highlight ? null : GLOW[variant];

  return (
    <svg className="node-card__art" viewBox={`0 0 ${ART_WIDTH} ${ART_HEIGHT}`} focusable="false" aria-hidden="true">
      <defs>
        <clipPath id={id('clip')}>
          <path d={SHAPE} />
        </clipPath>
        <linearGradient id={id('sheen')} x1="0" y1="0" x2="0" y2={ART_HEIGHT} gradientUnits="userSpaceOnUse">
          <Stop offset={0} token="--flow-text-rgb" opacity={highlight ? 0.11 : 0.1} />
          <Stop offset={0.5} token="--flow-text-rgb" opacity={0.025} />
          <Stop offset={1} token="--flow-text-rgb" opacity={0} />
        </linearGradient>
        <linearGradient id={id('stroke')} x1="0" y1="0" x2={ART_WIDTH} y2={ART_HEIGHT} gradientUnits="userSpaceOnUse">
          <Stop offset={0} token="--flow-text-rgb" opacity={highlight ? 0.4 : glow ? glow.stroke + 0.06 : 0.3} />
          <Stop offset={0.45} token="--flow-text-rgb" opacity={0.07} />
          <Stop offset={1} token="--flow-violet-bright-rgb" opacity={0.2} />
        </linearGradient>
        <linearGradient id={id('hl')} x1="0" y1="0" x2={ART_WIDTH} y2={ART_HEIGHT} gradientUnits="userSpaceOnUse">
          <Stop offset={0} token="--flow-violet-rgb" opacity={1} />
          <Stop offset={0.5} token="--flow-violet-deep-rgb" opacity={1} />
          <Stop offset={1} token="--flow-blue-rgb" opacity={0.96} />
        </linearGradient>
        <radialGradient id={id('blue')} cx="105" cy="182" r="105" gradientUnits="userSpaceOnUse">
          <Stop offset={0} token="--flow-blue-vivid-rgb" opacity={glow?.blue ?? 0} />
          <Stop offset={0.55} token="--flow-blue-rgb" opacity={(glow?.blue ?? 0) * 0.45} />
          <Stop offset={1} token="--flow-blue-rgb" opacity={0} />
        </radialGradient>
        <radialGradient id={id('violet')} cx="24" cy="176" r="112" gradientUnits="userSpaceOnUse">
          <Stop offset={0} token="--flow-violet-rgb" opacity={glow?.violet ?? 0} />
          <Stop offset={1} token="--flow-violet-rgb" opacity={0} />
        </radialGradient>
        <radialGradient id={id('orb')} cx={ART_ORB.cx} cy={ART_ORB.cy - 8} r="30" gradientUnits="userSpaceOnUse">
          <Stop offset={0} token="--flow-text-rgb" opacity={0.26} />
          <Stop offset={1} token="--flow-text-rgb" opacity={0.05} />
        </radialGradient>
      </defs>

      {/* Body */}
      {highlight ? (
        <path d={SHAPE} style={{ fill: `url(#${id('hl')})` }} />
      ) : (
        <path d={SHAPE} style={{ fill: `rgb(var(--flow-surface-rgb) / ${glow?.base ?? 0.88})` }} />
      )}
      <g clipPath={`url(#${id('clip')})`}>
        {!highlight && (
          <>
            <rect width={ART_WIDTH} height={ART_HEIGHT} style={{ fill: `url(#${id('violet')})` }} />
            <rect width={ART_WIDTH} height={ART_HEIGHT} style={{ fill: `url(#${id('blue')})` }} />
          </>
        )}
        <rect width={ART_WIDTH} height={ART_HEIGHT} style={{ fill: `url(#${id('sheen')})` }} />
        {/* Inner highlight: a wide faint stroke, clipped so only the inside half shows. */}
        <path className="node-card__inner" d={SHAPE} />
      </g>

      {/* Outer stroke, plus a stronger ring for keyboard focus and the selected state. */}
      <path className="node-card__outline" d={SHAPE} style={{ stroke: `url(#${id('stroke')})` }} />
      <path className="node-card__ring" d={SHAPE} />

      {showOrb && (
        <g>
          <circle
            cx={ART_ORB.cx}
            cy={ART_ORB.cy}
            r={ART_ORB.r}
            className="node-card__orb"
            style={{ fill: `url(#${id('orb')})` }}
          />
          <circle cx={ART_ORB.cx} cy={ART_ORB.cy} r="3.6" className="node-card__orb-dot" />
        </g>
      )}

      {/* Connector ports on the left and right edges. */}
      {[0, ART_WIDTH].map((x) => (
        <g key={x}>
          <circle cx={x} cy={ART_PORT_Y} r="6" className="node-card__port" />
          <circle cx={x} cy={ART_PORT_Y} r="2" className="node-card__port-core" />
        </g>
      ))}
    </svg>
  );
}
