// @live
// Phone-width version of how-it-works.tsx: the same story as a vertical flow with
// fewer elements and larger type, because the wide figure scales below legibility
// at 390px. Keep the two in step. Render with: make docs-diagrams
import type { CSSProperties, ReactNode } from 'react';
import { Arrow, Diagram } from '@flanksource/facet';

const NIGHT = {
  bg: '#0b1023',
  grid: 'rgba(148,163,184,0.07)',
  card: '#151b33',
  hub: '#11173a',
  edge: '#2a3354',
  text: '#f8fafc',
  muted: '#94a3b8',
  rail: '#6366f1',
  green: '#4ade80',
  purple: '#a78bfa',
  orange: '#fb923c',
};

const MONO = '"Fira Code", "JetBrains Mono", ui-monospace, monospace';
const SANS = '"Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif';

const column = (gap: number): CSSProperties => ({ display: 'flex', flexDirection: 'column', gap });

function Card({ id, label, color, children }: { id: string; label: string; color: string; children: ReactNode }) {
  return (
    <div
      id={id}
      style={{ position: 'relative', width: '100%', padding: '26px 20px 20px', borderRadius: 14, border: `1px solid ${NIGHT.edge}`, backgroundColor: NIGHT.card, boxSizing: 'border-box' }}
    >
      <span
        style={{
          position: 'absolute',
          top: -11,
          left: 14,
          padding: '0 6px',
          borderRadius: 4,
          backgroundColor: NIGHT.bg,
          color,
          fontFamily: MONO,
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
      {children}
    </div>
  );
}

function Line({ children, mono }: { children: ReactNode; mono?: boolean }) {
  return <div style={{ fontFamily: mono ? MONO : SANS, fontSize: 20, lineHeight: 1.4, color: mono ? NIGHT.text : NIGHT.muted }}>{children}</div>;
}

const flow = (color: string, strokeWidth = 3) => ({ color, strokeWidth, dashness: { animation: 1 } });

export default function HowGomplateWorksNarrow() {
  return (
    <div
      style={{
        width: 560,
        padding: '40px 28px',
        boxSizing: 'border-box',
        backgroundColor: NIGHT.bg,
        backgroundImage: `linear-gradient(${NIGHT.grid} 1px, transparent 1px), linear-gradient(90deg, ${NIGHT.grid} 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
        fontFamily: SANS,
        lineHeight: 1.25,
      }}
    >
      <Diagram className="relative">
        {(id) => (
          <>
            <div style={column(64)}>
              <Card id={id('input')} label="Template + environment" color={NIGHT.green}>
                <div style={column(8)}>
                  <Line mono>{'{{ .name | strings.ToUpper }}'}</Line>
                  <Line mono>{'name.upperAscii()'}</Line>
                  <Line>Go template or CEL, over a map or struct</Line>
                </div>
              </Card>
              <div
                id={id('hub')}
                style={{
                  ...column(10),
                  alignItems: 'center',
                  padding: '24px 20px',
                  borderRadius: 18,
                  border: `2px solid ${NIGHT.rail}`,
                  backgroundColor: NIGHT.hub,
                  boxShadow: `0 0 56px ${NIGHT.rail}55`,
                }}
              >
                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 600, color: NIGHT.text }}>gomplate</div>
                <div style={{ fontSize: 20, color: NIGHT.muted, textAlign: 'center' }}>One function library, compiled and cached</div>
                <div style={{ fontFamily: MONO, fontSize: 16, color: NIGHT.purple }}>strings · coll · data · math · time …</div>
              </div>
              <Card id={id('out')} label="Result" color={NIGHT.orange}>
                <Line>A string, a typed value, or your struct with its fields templated</Line>
              </Card>
            </div>

            <Arrow from={id('input')} to={id('hub')} startAnchor="bottom" endAnchor="top" path="straight" {...flow(NIGHT.green)} />
            <Arrow from={id('hub')} to={id('out')} startAnchor="bottom" endAnchor="top" path="straight" {...flow(NIGHT.rail)} />
          </>
        )}
      </Diagram>
    </div>
  );
}
