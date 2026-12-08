import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, UiSample } from '../../data';
import { ArrowRight, Layers } from 'lucide-react';

interface UiSamplesProps {
  onOpenFile: (key: string) => void;
}

const statusColor: Record<string, string> = {
  live: 'var(--color-success)',
  beta: 'var(--color-warning)',
  wip: 'var(--color-muted)',
};

export default function UiSamples({ onOpenFile }: UiSamplesProps) {
  const { uiSamples } = PORTFOLIO_DATA;
  const featured = uiSamples.filter((s) => s.featured);
  const rest = uiSamples.filter((s) => !s.featured);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30, maxWidth: 900 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <Layers size={20} style={{ color: 'var(--color-accent)' }} />
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--color-text)', margin: 0 }}>
          Frontend UI Samples
        </h1>
      </div>
      <p style={{ color: 'var(--color-text-soft)', fontSize: 15.5, lineHeight: 1.7, maxWidth: 720, margin: 0 }}>
        Carefully crafted frontend recreations and original UI builds focused on interaction, motion, and polish.
      </p>

      {featured.length > 0 && (
        <>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-muted)', marginBottom: 14 }}>Featured</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            {featured.map((sample) => (
              <SampleCard key={sample.name} sample={sample} onClick={() => onOpenFile(getUiKey(sample.name))} />
            ))}
          </div>
        </>
      )}

      {rest.length > 0 && (
        <>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-muted)', marginBottom: 14, marginTop: 8 }}>All UI Samples</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            {rest.map((sample) => (
              <SampleCard key={sample.name} sample={sample} onClick={() => onOpenFile(getUiKey(sample.name))} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function getUiKey(name: string) {
  const map: Record<string, string> = {
    'OH Studio': 'ui_oh_studio',
    'Basic Agency': 'ui_basic_agency',
    'Backstage Talks': 'ui_backstage_talks',
    'Brainwave AI': 'ui_brainwave',
    'iPhone 15 Pro': 'ui_apple_iphone15',
  };
  return map[name];
}

function SampleCard({ sample, onClick }: { sample: UiSample; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      className="card"
      style={{ padding: '22px 24px', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', overflow: 'hidden' }}
    >
      <div style={{ position: 'absolute', top: 0, right: 0, width: 120, height: 120, borderRadius: '0 0 0 60%', background: `${sample.color}12`, pointerEvents: 'none' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: sample.color }}>{sample.name}</span>
          {sample.featured && (
            <span style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '2px 8px', borderRadius: 6, background: `${sample.color}10`, color: sample.color, border: `1px solid ${sample.color}33` }}>
              Featured
            </span>
          )}
        </div>
        <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 6, background: `${statusColor[sample.status]}10`, color: statusColor[sample.status], border: `1px solid ${statusColor[sample.status]}33` }}>
          {sample.status}
        </span>
      </div>
      <p style={{ color: 'var(--color-text-soft)', fontSize: 14, lineHeight: 1.65, margin: 0 }}>{sample.desc}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
        {sample.stack.flatMap((s) => s.items).slice(0, 6).map((item) => (
          <span key={item} style={{ fontSize: 11.5, fontWeight: 600, padding: '3px 10px', borderRadius: 6, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text-soft)' }}>{item}</span>
        ))}
        {sample.stack.flatMap((s) => s.items).length > 6 && (
          <span style={{ fontSize: 11.5, fontWeight: 600, padding: '3px 10px', borderRadius: 6, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-muted)' }}>…</span>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
        <span style={{ fontSize: 12, color: 'var(--color-text-soft)', fontWeight: 600 }}>View engineering breakdown →</span>
        <ArrowRight size={14} style={{ color: 'var(--color-accent)' }} />
      </div>
    </motion.div>
  );
}
