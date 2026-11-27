interface ProgressSegmentsProps {
  /** 0 to 100. */
  value: number;
  /** Accessible name, for example "Customer onboarding progress". */
  label: string;
  segments?: number;
}

/** Thin progress bar drawn as separate rounded segments. The fill runs continuously across them. */
export function ProgressSegments({ value, label, segments = 5 }: ProgressSegmentsProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const share = 100 / segments;

  return (
    <div
      className="progress-segments"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      {Array.from({ length: segments }, (_, index) => {
        const fill = Math.min(1, Math.max(0, (clamped - index * share) / share));
        return (
          <span key={index} className="progress-segments__track" aria-hidden="true">
            <span className="progress-segments__fill" style={{ width: `${(fill * 100).toFixed(1)}%` }} />
          </span>
        );
      })}
    </div>
  );
}
