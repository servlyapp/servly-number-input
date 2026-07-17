import type { Preview } from '@storybook/react-vite';
import '../src/styles.css';
import '../src/stories/storybook.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      expanded: true,
      sort: 'requiredFirst',
    },
    docs: {
      toc: true,
    },
  },
  decorators: [
    (Story) => (
      <main className="servly-storybook-surface">
        <Story />
      </main>
    ),
  ],
};

export default preview;
