/**
 * Decorative page background built from CSS gradients and inline SVG. It renders immediately with no
 * WebGL or canvas, and its ribbon drift is removed for `prefers-reduced-motion: reduce`.
 */
export function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true" data-testid="page-background">
      <div className="ambient-bg__base" />
      <div className="ambient-bg__bloom ambient-bg__bloom--left" />
      <div className="ambient-bg__bloom ambient-bg__bloom--map" />
      <div className="ambient-bg__bloom ambient-bg__bloom--floor" />

      <svg
        className="ambient-bg__ribbons"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMin slice"
        focusable="false"
      >
        <defs>
          <linearGradient id="ambient-ribbon-core" x1="0" y1="-40" x2="40" y2="620" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f3e9ff" stopOpacity="0.62" />
            <stop offset="0.16" stopColor="#c99cff" stopOpacity="0.55" />
            <stop offset="0.45" stopColor="#8b4be8" stopOpacity="0.3" />
            <stop offset="0.75" stopColor="#5c2bb0" stopOpacity="0.12" />
            <stop offset="1" stopColor="#3a1470" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ambient-ribbon-soft" x1="0" y1="-40" x2="-60" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#d8b8ff" stopOpacity="0.32" />
            <stop offset="0.35" stopColor="#8b4be8" stopOpacity="0.24" />
            <stop offset="0.8" stopColor="#4a2490" stopOpacity="0.07" />
            <stop offset="1" stopColor="#2a0d52" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="ambient-bg__ribbon-float">
          <g className="ambient-bg__ribbon-halo">
            <path
              d="M430 0C420 110 452 190 438 300C428 380 410 440 470 470C474 440 470 380 478 300C490 190 470 110 480 0Z"
              fill="url(#ambient-ribbon-soft)"
            />
            <path
              d="M570 0C560 130 590 220 584 330C580 420 600 490 606 520C616 480 624 410 620 330C614 220 634 130 622 0Z"
              fill="url(#ambient-ribbon-soft)"
            />
            <path
              d="M626 0C618 120 640 200 634 300C630 370 646 410 650 430C660 400 668 350 664 290C658 200 676 120 668 0Z"
              fill="url(#ambient-ribbon-soft)"
            />
          </g>

          <g className="ambient-bg__ribbon-core">
            <path
              d="M532 0C520 100 544 180 536 280C530 340 552 370 560 390C568 370 578 330 572 270C564 170 584 100 574 0Z"
              fill="url(#ambient-ribbon-core)"
            />
            <path
              d="M448 0C440 80 456 150 450 220C446 270 454 290 458 300C464 280 470 250 468 210C462 140 470 70 466 0Z"
              fill="url(#ambient-ribbon-core)"
            />
            <path
              d="M596 0C590 78 606 130 602 190C599 240 610 268 614 282C619 262 626 226 623 182C618 124 630 70 624 0Z"
              fill="url(#ambient-ribbon-core)"
            />
          </g>
        </g>
      </svg>

      <div className="ambient-bg__dots" />
      <div className="ambient-bg__vignette" />
    </div>
  );
}
