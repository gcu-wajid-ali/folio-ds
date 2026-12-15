import type { Meta, StoryObj } from '@storybook/react';
import { SearchField } from '@folio-ds/react';

const meta: Meta<typeof SearchField> = {
  title: 'Components/SearchField',
  component: SearchField,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SearchField>;

export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: 'folio' } };
