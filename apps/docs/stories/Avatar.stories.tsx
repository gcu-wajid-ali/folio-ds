import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from '@folio-ds/react';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Wajid Ali', size: 'md' },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Initials: Story = {};
export const Large: Story = { args: { size: 'lg' } };
export const Small: Story = { args: { size: 'sm' } };
