import type { ReactNode } from 'react';

/** Minimal browser chrome that shows the real host a preview was recorded from. */
export default function BrowserFrame({ url, children }: { url?: string; children: ReactNode }) {
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'preview';
  return (
    <div className="browser-frame">
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{host}</span>
      </div>
      <div className="browser-screen">{children}</div>
    </div>
  );
}
