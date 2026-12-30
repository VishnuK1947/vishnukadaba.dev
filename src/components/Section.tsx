import type { ReactNode } from 'react';

/** One band of the page: a label in the gutter, content beside it. */
export function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className="band reveal">
      <h2 className="label mb-2 page:mb-0">{label}</h2>
      <div>{children}</div>
    </section>
  );
}
