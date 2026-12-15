import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, Badge, ListItem } from '@folio-ds/react';

const meta: Meta<typeof ListItem> = {
  title: 'Components/ListItem',
  component: ListItem,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 380 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ListItem>;

export const Basic: Story = {
  args: {
    title: 'Wajid Ali',
    subtitle: 'Senior / Lead Full-Stack Engineer',
    leading: <Avatar name="Wajid Ali" size="sm" />,
    trailing: <Badge tone="success">Active</Badge>,
  },
};

export const Interactive: Story = {
  args: {
    title: 'Open Folio DS',
    subtitle: 'Cross-platform design system',
    interactive: true,
    onPress: () => undefined,
  },
};
