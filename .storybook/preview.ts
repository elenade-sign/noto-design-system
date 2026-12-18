import type { Preview } from '@storybook/react-vite';
import { themes } from 'storybook/theming';
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    docs: { theme: themes.dark },
    options: {
      storySort: { order: ['Introduction', 'Foundations', ['Colors', 'Typography', 'Spacing & Radius'], 'Components'] },
    },
  },
};

export default preview;
