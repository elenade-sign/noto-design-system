// Building blocks for the Foundations documentation pages.
// They read src/tokens/tokens.json, so the docs update when tokens are regenerated.
import tokens from '../tokens/tokens.json';
import './foundations.css';

const prims = tokens.primitives;

/** Every primitive color scale (neutral, plum, blue…), one row per scale. */
export function ColorScales() {
  const scales = new Map<string, { name: string; value: string }[]>();
  for (const t of prims) {
    const m = t.name.match(/^color-([a-z]+)-\d+$/); // skip alpha variants like -a16
    if (!m) continue;
    if (!scales.has(m[1])) scales.set(m[1], []);
    scales.get(m[1])!.push(t);
  }
  return (
    <div className="nn-doc sb-unstyled">
      {[...scales].map(([scale, steps]) => (
        <div key={scale} className="nn-scale">
          <div className="nn-scale-name">{scale}</div>
          <div className="nn-scale-steps">
            {steps.map((s) => (
              <div key={s.name} className="nn-step">
                <div className="nn-step-swatch" style={{ background: `var(--${s.name})` }} />
                <code>{s.name.split('-').pop()}</code>
                <span>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Semantic color tokens for one group (bg, action, text, border, icon). */
export function SemanticColors({ group }: { group: string }) {
  const list = tokens.semantic.filter((t) => t.name.startsWith(`color-${group}-`));
  return (
    <div className="nn-doc nn-table sb-unstyled">
      {list.map((t) => (
        <div key={t.name} className="nn-row">
          <div className="nn-row-swatch" style={{ background: `var(--${t.name})` }} />
          <code>--{t.name}</code>
          <span className="nn-muted">{t.ref ? `→ ${t.ref}` : t.value}</span>
        </div>
      ))}
    </div>
  );
}

const DEVICES = ['Desktop', 'Tablet', 'Mobile'] as const;

/** All text styles, rendered live with their values per breakpoint. */
export function TypeScale() {
  return (
    <div className="nn-doc nn-table sb-unstyled">
      {tokens.textStyles.map((s) => (
        <div key={s.slug} className="nn-type-row">
          <div className={`text-${s.slug}`}>{s.name}</div>
          <code>.text-{s.slug}</code>
          <div className="nn-type-specs">
            {DEVICES.map((d) => {
              const v = s[d];
              return (
                <span key={d}>
                  <b>{d}</b> {v.size.replace('font-size-', '')}px · {v.weight} · {Math.round(v.lineHeight * 100)}%
                  {v.letterSpacing ? ` · ${Math.round(v.letterSpacing * 1000) / 10}%` : ''}
                </span>
              );
            })}
            {s.uppercase && <span>Uppercase</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Spacing or radius scale. */
export function SizeScale({ group }: { group: 'spacing' | 'radius' }) {
  const list = prims.filter((t) => t.name.startsWith(`${group}-`));
  return (
    <div className="nn-doc nn-table sb-unstyled">
      {list.map((t) => (
        <div key={t.name} className="nn-row">
          {group === 'spacing' ? (
            <div className="nn-bar" style={{ width: `var(--${t.name})` }} />
          ) : (
            <div className="nn-radius" style={{ borderRadius: `var(--${t.name})` }} />
          )}
          <code>--{t.name}</code>
          <span className="nn-muted">{t.value === '0' ? '0' : `${t.value}px`}</span>
        </div>
      ))}
    </div>
  );
}
