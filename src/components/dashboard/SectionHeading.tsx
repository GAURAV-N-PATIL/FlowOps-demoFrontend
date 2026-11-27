import type { ReactNode } from 'react';

interface SectionHeadingProps {
  /** Lets a section reference its heading with aria-labelledby. */
  id: string;
  children: ReactNode;
}

/** Heading that sits directly above a dashboard section (for example "AI Workflow Map"). */
export function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <h2 id={id} className="section-heading">
      {children}
    </h2>
  );
}
