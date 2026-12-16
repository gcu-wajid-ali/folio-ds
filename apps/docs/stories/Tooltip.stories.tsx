import type { Meta, StoryObj } from '@storybook/react';
import { IconButton, Tooltip } from '@folio-ds/react';

const meta: Meta = {
  title: 'Components/Tooltip',
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj;

export const WithIconButton: Story = {
  render: () => (
    <Tooltip content="Edit profile">
      <IconButton label="Edit profile" variant="subtle">
        ✎
      </IconButton>
    </Tooltip>
  ),
};