import type { Meta, StoryObj } from '@storybook/react';
import { color, semantic, space, radius } from '@folio-ds/tokens';

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div style={{ width: 120 }}>
      <div
        style={{
          height: 64,
          borderRadius: 10,
          background: value,
          border: '1px solid #CDD3DE',
          marginBottom: 8,
        }}
      />
      <div style={{ fontSize: 12, fontWeight: 600 }}>{name}</div>
      <div style={{ fontSize: 11, color: '#5B6B8C' }}>{value}</div>
    </div>
  );
}

function Foundations() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 800 }}>
      <section>
        <h3 style={{ marginTop: 0 }}>Ink</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {Object.entries(color.ink).map(([k, v]) => (
            <Swatch key={k} name={`ink.${k}`} value={v} />
          ))}
        </div>
      </section>
      <section>
        <h3>Seafoam</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {Object.entries(color.seafoam).map(([k, v]) => (
            <Swatch key={k} name={`seafoam.${k}`} value={v} />
          ))}
        </div>
      </section>
      <section>
        <h3>Coral</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {Object.entries(color.coral).map(([k, v]) => (
            <Swatch key={k} name={`coral.${k}`} value={v} />
          ))}
        </div>
      </section>
      <section>
        <h3>Amber</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {Object.entries(color.amber).map(([k, v]) => (
            <Swatch key={k} name={`amber.${k}`} value={v} />
          ))}
        </div>
      </section>
      <section>
        <h3>Semantic (light)</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {Object.entries(semantic).map(([k, v]) => (
            <Swatch key={k} name={`semantic.${k}`} value={v} />
          ))}
        </div>
        <p style={{ fontSize: 13, color: 'var(--folio-semantic-fgMuted)', marginBottom: 0 }}>
          Toggle the toolbar theme to dark to preview <code>semanticDark</code> via CSS variables.
        </p>
      </section>
      <section>
        <h3>Space / radius</h3>
        <pre style={{ background: '#fff', padding: 16, borderRadius: 10, border: '1px solid #E8EBF1' }}>
          {JSON.stringify({ space, radius }, null, 2)}
        </pre>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: 'Foundations/Tokens',
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj;

export const Overview: Story = {
  render: () => <Foundations />,
};