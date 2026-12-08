import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data';
import resumePdf from '../../resume.pdf';
import { FileText, Download, ExternalLink, Award } from 'lucide-react';

export default function Resume() {
  const { name } = PORTFOLIO_DATA.profile;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30, maxWidth: 720, margin: '0 auto' }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
        style={{ textAlign: 'center', padding: '40px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}
      >
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--color-accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
          <FileText size={34} style={{ color: 'var(--color-accent)' }} />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--color-text)', margin: 0 }}>Official Resume</h2>
        <p style={{ color: 'var(--color-text-soft)', fontSize: 15, lineHeight: 1.7, margin: 0, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
          Download the latest copy of my professional resume detailing experience, skills, and projects.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ width: 'fit-content' }}
          >
            <ExternalLink size={16} style={{ marginRight: 8 }} /> View PDF
          </a>
          <a
            href={resumePdf}
            download={`${name.replace(/ /g, '_')}_Resume.pdf`}
            className="btn btn-outline"
            style={{ width: 'fit-content' }}
          >
            <Download size={16} style={{ marginRight: 8 }} /> Download PDF
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
        style={{ padding: '26px 32px', display: 'flex', flexDirection: 'column', gap: 14 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <Award size={18} style={{ color: 'var(--color-accent)' }} />
          <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)' }}>File Metadata</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
          <MetaRow label="Format" value="Portable Document Format (PDF)" accentColor="var(--color-success)" />
          <MetaRow label="Last Update" value="2026-06-01" accentColor="var(--color-accent)" />
          <MetaRow label="Size" value="~ 73 KB" accentColor="var(--color-text-soft)" />
          <MetaRow label="Verification" value="Validated PDF File" accentColor="var(--color-muted)" />
        </div>
      </motion.div>
    </div>
  );
}

function MetaRow({ label, value, accentColor }: { label: string; value: string; accentColor: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-muted)' }}>{label}</div>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: accentColor }}>{value}</div>
    </div>
  );
}
