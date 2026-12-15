import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from '@folio-ds/react';

const meta: Meta<typeof IconButton> = {
  title: 'Components/IconButton',
  component: IconButton,
  args: { label: 'More actions', children: '⋯', variant: 'subtle' },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Subtle: Story = {};
export const Ghost: Story = { args: { variant: 'ghost', children: '✎' } };
