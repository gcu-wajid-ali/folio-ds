import type { Meta, StoryObj } from '@storybook/react';
import { TextField } from '@folio-ds/react';

const meta: Meta<typeof TextField> = {
  title: 'Components/TextField',
  component: TextField,
  args: {
    label: 'Work email',
    placeholder: 'you@company.com',
  },
};

export default meta;
type Story = StoryObj<typeof TextField>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { hint: 'We will never share your email.' },
};

export const WithError: Story = {
  args: { error: 'Enter a valid email address.', defaultValue: 'not-an-email' },
};
