import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use **Primary** for the main action on a screen (one per view), **Secondary** for alternative actions, ' +
          '**Tertiary** for low-emphasis actions such as "Cancel" or inline actions. ' +
          'Hover and pressed states are interactive: try them in the Playground.',
      },
    },
  },
  args: { children: 'Button', variant: 'primary', size: 'large', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary'] },
    size: { control: 'inline-radio', options: ['large', 'medium', 'small'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Tertiary: Story = { args: { variant: 'tertiary' } };

const variants = ['primary', 'secondary', 'tertiary'] as const;
const sizes = ['large', 'medium', 'small'] as const;
const states = ['default', 'hover', 'pressed', 'disabled'] as const;

/** Every variant, size and state — mirrors the Figma component set. */
export const AllVariants: Story = {
  name: 'All variants',
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(4, max-content)', gap: '16px 40px', alignItems: 'center', fontFamily: 'var(--font-family-primary)', color: 'var(--color-text-secondary)', fontSize: 12 }}>
      <span />
      {states.map((s) => (
        <span key={s} style={{ textTransform: 'capitalize' }}>{s}</span>
      ))}
      {variants.flatMap((v) =>
        sizes.map((sz) => (
          <div key={`${v}-${sz}`} style={{ display: 'contents' }}>
            <span style={{ textTransform: 'capitalize' }}>{v} · {sz}</span>
            {states.map((st) => (
              <div key={st}>
                <Button
                  variant={v}
                  size={sz}
                  disabled={st === 'disabled'}
                  data-state={st === 'hover' || st === 'pressed' ? st : undefined}
                >
                  Button
                </Button>
              </div>
            ))}
          </div>
        )),
      )}
    </div>
  ),
};
