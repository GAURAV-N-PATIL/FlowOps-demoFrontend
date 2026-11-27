import { MAP_HEIGHT, MAP_WIDTH } from './geometry';

interface ConnectorLayerProps {
  /** One SVG path per link, in map units. */
  paths: readonly string[];
}

/** A single SVG behind all cards: a soft glow underlay plus a crisp line for each link. */
export function ConnectorLayer({ paths }: ConnectorLayerProps) {
  return (
    <svg
      className="connector-layer"
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      focusable="false"
      aria-hidden="true"
    >
      {paths.map((d) => (
        <g key={d} className="connector">
          {/* pathLength=1 lets the entrance timeline draw the stroke without measuring the path. */}
          <path className="connector__glow" d={d} pathLength={1} />
          <path className="connector__line" d={d} pathLength={1} />
        </g>
      ))}
    </svg>
  );
}
