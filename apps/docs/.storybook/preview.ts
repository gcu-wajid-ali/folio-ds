import type { Decorator, Preview } from '@storybook/react';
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
  color: var(--folio-semantic-fg);
  background: var(--folio-semantic-bg);
}
`;
    document.head.appendChild(style);
  }
}

const withFolioTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme ?? 'light';
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    let force = document.getElementById('folio-theme-force') as HTMLStyleElement | null;
    if (!force) {
      force = document.createElement('style');
      force.id = 'folio-theme-force';
      document.head.appendChild(force);
    }

    if (theme === 'dark') {
      root.setAttribute('data-folio-theme', 'dark');
      // Override Storybook backgrounds addon so dark theme is visible in the canvas.
      force.textContent =
        'html, body { background: #121A2B !important; color: #F5F7FA !important; }';
    } else {
      root.removeAttribute('data-folio-theme');
      force.textContent = '';
    }
  }

  return Story();
};

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Folio light / dark semantic theme',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [withFolioTheme],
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
