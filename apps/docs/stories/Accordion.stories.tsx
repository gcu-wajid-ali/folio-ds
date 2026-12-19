import type { Meta, StoryObj } from '@storybook/react';
import { Accordion } from '@folio-ds/react';

const items = [
  {
    id: 'tokens',
    title: 'Tokens',
    content: 'Colour, space, type, radius, elevation, and motion live in @folio-ds/tokens.',
  },
  {
    id: 'web',
    title: 'React',
    content: 'Web primitives consume CSS variables exported by the tokens package.',
  },
  {
    id: 'native',
    title: 'React Native',
    content: 'Mobile primitives use the same token names as numeric StyleSheet values.',
  },
];

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  args: { items },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {};
export const Multiple: Story = {
  args: { allowMultiple: true, defaultOpenIds: ['tokens', 'web'] },
};
export const FirstOpen: Story = {
  args: { defaultOpenIds: ['tokens'] },
};
