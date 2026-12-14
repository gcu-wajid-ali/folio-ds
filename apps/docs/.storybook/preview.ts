import type { Preview } from '@storybook/react';
import { cssVariablesAsString } from '@folio-ds/tokens';
import '../../../packages/react/src/styles.css';

if (typeof document !== 'undefined') {
  if (!document.getElementById('folio-ds-font')) {
    const link = document.createElement('link');
    link.id = 'folio-ds-font';
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap';
    document.head.appendChild(link);
  }

  if (!document.getElementById('folio-ds-tokens')) {
    const style = document.createElement('style');
    style.id = 'folio-ds-tokens';
    style.textContent = `${cssVariablesAsString('folio')}
body {
  font-family: var(--folio-fontFamily-sans);
  color: var(--folio-color-ink-900);
  background: var(--folio-color-ink-50);
}
`;
    document.head.appendChild(style);
  }
}

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    layout: 'centered',
    backgrounds: {
      default: 'folio',
      values: [
        { name: 'folio', value: '#F5F7FA' },
        { name: 'white', value: '#FFFFFF' },
        { name: 'ink', value: '#121A2B' },
      ],
    },
  },
};

export default preview;
