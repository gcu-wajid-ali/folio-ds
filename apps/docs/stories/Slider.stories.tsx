import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '@folio-ds/react';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
  args: { label: 'Volume', defaultValue: 40, min: 0, max: 100 },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {};
