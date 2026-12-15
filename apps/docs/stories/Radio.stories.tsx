import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from '@folio-ds/react';

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio',
  component: Radio,
};

export default meta;
type Story = StoryObj<typeof Radio>;

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Radio name="plan" label="Starter" defaultChecked />
      <Radio name="plan" label="Team" />
      <Radio name="plan" label="Enterprise" />
    </div>
  ),
};
