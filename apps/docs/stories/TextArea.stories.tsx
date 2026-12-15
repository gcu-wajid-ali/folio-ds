import type { Meta, StoryObj } from '@storybook/react';
import { TextArea } from '@folio-ds/react';

const meta: Meta<typeof TextArea> = {
  title: 'Components/TextArea',
  component: TextArea,
  args: {
    label: 'Notes',
    placeholder: 'Add context for reviewers…',
  },
};

export default meta;
type Story = StoryObj<typeof TextArea>;

export const Default: Story = {};
export const WithError: Story = {
  args: { error: 'Please add a short summary.', defaultValue: '' },
};
