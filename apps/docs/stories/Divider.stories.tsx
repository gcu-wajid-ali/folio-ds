import type { Meta, StoryObj } from '@storybook/react';
import { Divider, Button } from '@folio-ds/react';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <p style={{ margin: 0 }}>Section A</p>
      <Divider />
      <p style={{ margin: 0 }}>Section B</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <Button size="sm" variant="ghost">
        Edit
      </Button>
      <Divider orientation="vertical" />
      <Button size="sm" variant="ghost">
        Share
      </Button>
    </div>
  ),
};
