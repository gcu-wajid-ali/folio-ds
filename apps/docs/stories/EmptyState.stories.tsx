import type { Meta, StoryObj } from '@storybook/react';
import { Button, EmptyState } from '@folio-ds/react';

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  args: {
    icon: '📭',
    title: 'No components yet',
    description: 'Add a primitive to the catalog to start documenting usage.',
    action: <Button>Add component</Button>,
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {};
export const WithoutAction: Story = {
  args: {
    icon: '⌕',
    title: 'No matches',
    description: 'Try a different search for tokens or component names.',
    action: undefined,
  },
};
