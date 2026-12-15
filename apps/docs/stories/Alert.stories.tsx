import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from '@folio-ds/react';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  args: {
    title: 'Heads up',
    children: 'Storybook docs build completed successfully.',
    tone: 'info',
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {};
export const Success: Story = {
  args: { tone: 'success', title: 'Published', children: 'v0.1.0 is on main.' },
};
export const Warning: Story = {
  args: { tone: 'warning', title: 'Coverage', children: 'Add a few more unit tests before release.' },
};
export const Danger: Story = {
  args: { tone: 'danger', title: 'Build failed', children: 'Typecheck reported unused locals.' },
};
