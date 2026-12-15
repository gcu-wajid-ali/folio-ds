import type { Meta, StoryObj } from '@storybook/react';
import { ProgressBar } from '@folio-ds/react';

const meta: Meta<typeof ProgressBar> = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  args: { value: 64, label: 'Upload progress' },
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Partial: Story = {};
export const Complete: Story = { args: { value: 100 } };
