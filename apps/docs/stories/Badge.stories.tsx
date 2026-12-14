import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@folio-ds/react';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'In review', tone: 'neutral' },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Neutral: Story = {};
export const Success: Story = { args: { tone: 'success', children: 'Shipped' } };
export const Warning: Story = { args: { tone: 'warning', children: 'Needs attention' } };
export const Danger: Story = { args: { tone: 'danger', children: 'Blocked' } };
