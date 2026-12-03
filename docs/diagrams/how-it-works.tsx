// @live
// How gomplate evaluates a template, for the docs landing page (night theme).
// A caller hands gomplate a Template (Go template, CEL expression or, when the js
// extension is registered, JavaScript) and an environment. gomplate parses or
// compiles it against the shared function library plus any registered extensions,
// caches the compiled program, and returns a string, a typed value or, through
// StructTemplater.Walk, the caller's struct with its string fields templated.
//
// Layout is inline styles: facet bundles Tailwind v4 but only wires the PostCSS
// plugin for v3, so a template's own utility classes are not generated.
// Render with: make docs-diagrams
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
  railEnd: '#a855f7',
  green: '#4ade80',
  purple: '#a78bfa',
  orange: '#fb923c',
};

const MONO = '"Fira Code", "JetBrains Mono", ui-monospace, monospace';
const SANS = '"Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif';

const column = (gap: number): CSSProperties => ({ display: 'flex', flexDirection: 'column', gap });

function Card({ id, label, color, width, children }: { id: string; label: string; color: string; width: number; children: ReactNode }) {
  return (
    <div
      id={id}
      style={{ position: 'relative', width, padding: '24px 18px 18px', borderRadius: 12, border: `1px solid ${NIGHT.edge}`, backgroundColor: NIGHT.card, boxSizing: 'border-box' }}
    >
      <span
        style={{
          position: 'absolute',
          top: -9,
          left: 12,
          padding: '0 6px',
          borderRadius: 4,
          backgroundColor: NIGHT.bg,
          color,
          fontFamily: MONO,
          fontSize: 11,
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

function Title({ children }: { children: ReactNode }) {
  return <div style={{ marginBottom: 10, fontSize: 16, fontWeight: 600, color: NIGHT.text }}>{children}</div>;
}

function Code({ children, note }: { children: ReactNode; note: string }) {
  return (
    <div style={column(2)}>
      <span style={{ fontFamily: MONO, fontSize: 13, color: NIGHT.text, whiteSpace: 'nowrap' }}>{children}</span>
      <span style={{ fontSize: 12, color: NIGHT.muted }}>{note}</span>
    </div>
  );
}

function Chips({ items, color = NIGHT.muted }: { items: string[]; color?: string }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {items.map((name) => (
        <span key={name} style={{ padding: '2px 8px', borderRadius: 999, border: `1px solid ${NIGHT.edge}`, fontFamily: MONO, fontSize: 11, color }}>
          {name}
        </span>
      ))}
    </div>
  );
}

const FUNCTIONS = ['strings', 'coll', 'data', 'math', 'time', 'regexp', 'crypto', 'base64', 'filepath', 'random', 'uuid', 'net', 'aws', 'k8s'];

const flow = (color: string, strokeWidth = 2) => ({ color, strokeWidth, dashness: { animation: 1 } });

export default function HowGomplateWorks() {
  return (
    <div
      style={{
        width: 1200,
        padding: '48px 40px',
        boxSizing: 'border-box',
        backgroundColor: NIGHT.bg,
        backgroundImage: `linear-gradient(${NIGHT.grid} 1px, transparent 1px), linear-gradient(90deg, ${NIGHT.grid} 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
        fontFamily: SANS,
      }}
    >
      <Diagram className="relative">
        {(id) => (
          <>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div style={column(48)}>
                <Card id={id('template')} label="Template" color={NIGHT.green} width={270}>
                  <Title>One field picks the language</Title>
                  <div style={column(10)}>
                    <Code note="Template: Go text/template">{'{{ .name | strings.ToUpper }}'}</Code>
                    <Code note="Expression: CEL">{'name.upperAscii()'}</Code>
                    <Code note="Javascript: opt-in extension">{'Template.Javascript'}</Code>
                  </div>
                </Card>
                <Card id={id('env')} label="Environment" color={NIGHT.green} width={270}>
                  <Title>The data it reads</Title>
                  <Chips items={['map[string]any', 'Go structs', 'YAML / JSON']} color={NIGHT.text} />
                </Card>
              </div>

              <div style={{ ...column(72), alignItems: 'center', paddingTop: 36 }}>
                <div
                  id={id('hub')}
                  style={{
                    ...column(12),
                    alignItems: 'center',
                    width: 400,
                    padding: '24px 20px',
                    boxSizing: 'border-box',
                    borderRadius: 18,
                    border: `2px solid ${NIGHT.rail}`,
                    backgroundColor: NIGHT.hub,
                    boxShadow: `0 0 56px ${NIGHT.rail}55`,
                  }}
                >
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 600, color: NIGHT.text }}>gomplate</div>
                  <div style={{ fontFamily: MONO, fontSize: 12, color: NIGHT.muted }}>RunTemplate · RunExpression · StructTemplater</div>
                  <Chips items={['text/template', 'cel-go', 'otto']} color={NIGHT.text} />
                  <div style={{ fontSize: 12, color: NIGHT.muted, textAlign: 'center' }}>Compiled programs are cached per template</div>
                </div>
                <Card id={id('funcs')} label="Functions" color={NIGHT.purple} width={340}>
                  <Title>One library for both languages</Title>
                  <Chips items={FUNCTIONS} />
                  <div style={{ marginTop: 10, fontFamily: MONO, fontSize: 11, color: NIGHT.muted }}>+ gomplate.Register(extensions…)</div>
                </Card>
              </div>

              <div style={{ paddingTop: 36 }}>
                <Card id={id('out')} label="Result" color={NIGHT.orange} width={250}>
                  <Title>What the caller gets back</Title>
                  <div style={column(10)}>
                    <Code note="RunTemplate">string</Code>
                    <Code note="RunExpression">typed value</Code>
                    <Code note="StructTemplater.Walk">templated struct fields</Code>
                  </div>
                </Card>
              </div>
            </div>

            <Arrow from={id('template')} to={id('hub')} startAnchor="right" endAnchor={{ position: 'left', offset: { y: -20 } }} {...flow(NIGHT.green)} />
            <Arrow from={id('env')} to={id('hub')} startAnchor="right" endAnchor={{ position: 'left', offset: { y: 24 } }} {...flow(NIGHT.green)} />
            <Arrow from={id('funcs')} to={id('hub')} startAnchor="top" endAnchor="bottom" path="straight" {...flow(NIGHT.purple)} />
            <Arrow from={id('hub')} to={id('out')} startAnchor="right" endAnchor={{ position: 'left', offset: { y: -22 } }} path="straight" {...flow(NIGHT.rail, 3)} />
          </>
        )}
      </Diagram>
    </div>
  );
}
