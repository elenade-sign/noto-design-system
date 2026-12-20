import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip, type ChipType } from './Chip';
import sampleLogo from './assets/sample-logo.svg';

const SampleLogo = () => <img src={sampleLogo} alt="" width={28} height={16} />;

const meta = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Namespace chip. **Neutral** = available (+ to add), **Active** = selected (✓), ' +
          '**Warning** = collision (!), **Error** = error (!). Clicking a Neutral chip selects it and clicking ' +
          'an Active chip deselects it: the parent keeps that state and switches `type`. ' +
          'Use `logo` for namespaces that have one.',
      },
    },
  },
  args: { label: 'Freename', type: 'neutral', showAction: true, disabled: false },
  argTypes: {
    type: { control: 'inline-radio', options: ['neutral', 'active', 'warning', 'error'] },
    logo: { control: false },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Neutral: Story = { args: { type: 'neutral' } };
export const Active: Story = { args: { type: 'active' } };
export const Warning: Story = { args: { type: 'warning' } };
export const ErrorChip: Story = { name: 'Error', args: { type: 'error' } };
export const WithLogo: Story = { name: 'With logo', args: { logo: <SampleLogo /> } };

/** Click the chips: Neutral ↔ Active, as in the Figma prototype. */
export const Selectable: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const names = ['Freename', 'ENS', 'Unstoppable', 'Handshake'];
    const [selected, setSelected] = useState<string[]>(['ENS']);
    const toggle = (n: string) =>
      setSelected((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
    return (
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {names.map((n) => (
          <Chip
            key={n}
            label={n}
            type={selected.includes(n) ? 'active' : 'neutral'}
            onClick={() => toggle(n)}
          />
        ))}
      </div>
    );
  },
};

const rows: { type: ChipType; states: ('default' | 'hover' | 'disabled')[] }[] = [
  { type: 'neutral', states: ['default', 'hover', 'disabled'] },
  { type: 'active', states: ['default', 'hover'] },
  { type: 'warning', states: ['default', 'hover'] },
  { type: 'error', states: ['default', 'hover'] },
];

/** Every type and state — mirrors the Figma component set. */
export const AllVariants: Story = {
  name: 'All variants',
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: '16px 40px', alignItems: 'center', fontFamily: 'var(--font-family-primary)', color: 'var(--color-text-secondary)', fontSize: 12 }}>
      <span />
      <span>Default</span>
      <span>Hover</span>
      <span>Disabled</span>
      {rows.map(({ type, states }) => (
        <div key={type} style={{ display: 'contents' }}>
          <span style={{ textTransform: 'capitalize' }}>{type}</span>
          {(['default', 'hover', 'disabled'] as const).map((st) => (
            <div key={st}>
              {states.includes(st) && (
                <Chip
                  type={type}
                  label="Freename"
                  disabled={st === 'disabled'}
                  data-state={st === 'hover' ? 'hover' : undefined}
                />
              )}
            </div>
          ))}
        </div>
      ))}
      <span>Neutral · with logo</span>
      <div><Chip label="Freename" logo={<SampleLogo />} /></div>
      <div><Chip label="Freename" logo={<SampleLogo />} data-state="hover" /></div>
      <div><Chip label="Freename" logo={<SampleLogo />} disabled /></div>
      <span>Neutral · no action</span>
      <div><Chip label="Freename" showAction={false} /></div>
      <div><Chip label="Freename" showAction={false} data-state="hover" /></div>
      <div><Chip label="Freename" showAction={false} disabled /></div>
    </div>
  ),
};
