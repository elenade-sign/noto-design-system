import type { Meta, StoryObj } from '@storybook/react-vite';
import { BackLink } from './BackLink';

const meta = {
  title: 'Components/Back Link',
  component: BackLink,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Goes back to the parent page. Place it above the page title, with a label like "Back to <page>".',
      },
    },
  },
  args: { children: 'Back to API Key', href: '#' },
} satisfies Meta<typeof BackLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AbovePageTitle: Story = {
  name: 'Above a page title',
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-16)' }}>
      <BackLink {...args} />
      <h1 className="text-h1" style={{ margin: 0, color: 'var(--color-text-primary)' }}>API Key details</h1>
    </div>
  ),
};

/** Every state — mirrors the Figma component set. */
export const AllVariants: Story = {
  name: 'All variants',
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '16px 40px', alignItems: 'center', fontFamily: 'var(--font-family-primary)', color: 'var(--color-text-secondary)', fontSize: 12 }}>
      <span>Default</span>
      <span>Hover</span>
      <div><BackLink href="#">Back to API Key</BackLink></div>
      <div><BackLink href="#" data-state="hover">Back to API Key</BackLink></div>
    </div>
  ),
};
