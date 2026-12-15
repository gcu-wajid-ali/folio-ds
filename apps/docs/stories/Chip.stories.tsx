import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from '@folio-ds/react';

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
  args: { children: 'Design system' },
};

export default meta;
type Story = StoryObj<typeof Chip>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Removable: Story = {
  args: { selected: true, onRemove: () => undefined, children: 'TypeScript' },
};
