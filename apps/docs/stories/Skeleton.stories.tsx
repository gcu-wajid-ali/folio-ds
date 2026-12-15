import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@folio-ds/react';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Lines: Story = {
  render: () => (
    <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Skeleton height={18} width="70%" />
      <Skeleton height={14} />
      <Skeleton height={14} width="85%" />
    </div>
  ),
};

export const Avatar: Story = {
  args: { circle: true, width: 48, height: 48 },
};
