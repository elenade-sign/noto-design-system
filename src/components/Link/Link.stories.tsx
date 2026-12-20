import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';

const meta = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Text link. **Accent** = secondary action inside a card (e.g. "Change"), darker green on hover. ' +
          '**Inline** = link inside a sentence: white, green on hover. ' +
          'With `href` it renders a real link (`<a>`); without `href` it renders a button that looks like a link, ' +
          'for actions that do not navigate.',
      },
    },
  },
  args: { children: 'Link', variant: 'accent', href: '#' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['accent', 'inline'] },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Accent: Story = { args: { variant: 'accent', children: 'Change', href: undefined } };

export const Inline: Story = {
  args: { variant: 'inline' },
  render: (args) => (
    <p className="text-body" style={{ color: 'var(--color-text-secondary)', margin: 0 }}>
      By continuing you accept the <Link {...args}>Terms of Service</Link>.
    </p>
  ),
};

/** Every type and state — mirrors the Figma component set. */
export const AllVariants: Story = {
  name: 'All variants',
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '16px 40px', alignItems: 'center', fontFamily: 'var(--font-family-primary)', color: 'var(--color-text-secondary)', fontSize: 12 }}>
      <span />
      <span>Default</span>
      <span>Hover</span>
      {(['accent', 'inline'] as const).map((v) => (
        <div key={v} style={{ display: 'contents' }}>
          <span style={{ textTransform: 'capitalize' }}>{v}</span>
          <div><Link variant={v} href="#">Link</Link></div>
          <div><Link variant={v} href="#" data-state="hover">Link</Link></div>
        </div>
      ))}
    </div>
  ),
};
