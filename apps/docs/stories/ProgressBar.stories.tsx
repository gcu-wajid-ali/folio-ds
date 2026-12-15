import type { Meta, StoryObj } from '@storybook/react';
import { ProgressBar } from '@folio-ds/react';

const meta: Meta<typeof ProgressBar> = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 360, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  args: { value: 64, label: 'Upload progress' },
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Partial: Story = {};
export const Complete: Story = { args: { value: 100 } };
export const Empty: Story = { args: { value: 0 } };
export const Quarter: Story = { args: { value: 25 } };
