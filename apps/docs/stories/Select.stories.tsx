import type { Meta, StoryObj } from '@storybook/react';
import { Select } from '@folio-ds/react';

const options = [
  { value: 'gb', label: 'United Kingdom' },
  { value: 'ie', label: 'Ireland' },
  { value: 'de', label: 'Germany' },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  args: {
    label: 'Country',
    options,
    defaultValue: 'gb',
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { hint: 'Where your team is primarily based.' },
};

export const WithError: Story = {
  args: { error: 'Choose a country to continue.', defaultValue: '' },
};