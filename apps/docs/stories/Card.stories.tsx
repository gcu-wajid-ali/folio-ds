import type { Meta, StoryObj } from '@storybook/react';
import { Card, Button } from '@folio-ds/react';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Basic: Story = {
  args: {
    title: 'Sprint health',
    children: 'Four pull requests waiting on review. CI is green on main.',
  },
};

export const WithAction: Story = {
  render: () => (
    <Card title="Release candidate">
      <p style={{ marginTop: 0 }}>v0.1.0 is ready for Storybook publish and npm packaging.</p>
      <Button size="sm">View changelog</Button>
    </Card>
  ),
};
