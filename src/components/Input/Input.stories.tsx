import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Text field. **Password** adds an eye icon that shows or hides the value. ' +
          'Use the helper text for hints, or for the error message when `error` is on. ' +
          'Hover and focus are interactive: try them in the Playground.',
      },
    },
  },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
  args: {
    label: 'Full name',
    placeholder: 'Type your name',
    type: 'text',
    helperText: '',
    error: false,
    disabled: false,
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['text', 'password'] },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithHelper: Story = {
  name: 'With helper text',
  args: { helperText: 'As it appears on your ID' },
};

export const Password: Story = {
  args: { type: 'password', label: 'Password', placeholder: 'Enter your password', defaultValue: 'noto-network' },
};

export const ErrorState: Story = {
  name: 'Error',
  args: { error: true, defaultValue: 'J', helperText: 'Name must be at least 2 characters' },
};

export const Disabled: Story = { args: { disabled: true } };

const states = ['default', 'hover', 'focus', 'disabled', 'error'] as const;

/** Both types in every state — mirrors the Figma component set. */
export const AllVariants: Story = {
  name: 'All variants',
  decorators: [],
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 240px)', gap: '24px 24px', fontFamily: 'var(--font-family-primary)' }}>
      {(['text', 'password'] as const).flatMap((t) =>
        states.map((s) => (
          <div key={`${t}-${s}`} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>{t} · {s}</span>
            <Input
              type={t}
              label="Full name"
              placeholder="Type your name"
              defaultValue={s === 'focus' || s === 'error' ? 'Type your name' : undefined}
              disabled={s === 'disabled'}
              error={s === 'error'}
              className={s === 'hover' ? 'nn-input--force-hover' : s === 'focus' ? 'nn-input--force-focus' : undefined}
            />
          </div>
        )),
      )}
    </div>
  ),
};
