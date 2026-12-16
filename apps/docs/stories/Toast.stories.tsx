import type { Meta, StoryObj } from '@storybook/react';
import { Button, ToastProvider, useToast } from '@folio-ds/react';

function ToastDemo() {
  const { toast } = useToast();
  return (
    <label style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <span style={{ width: '100%', fontSize: 14, color: 'var(--folio-semantic-fgMuted)' }}>
        Toasts auto-dismiss after about four seconds.
      </span>
      <Button variant="secondary" onClick={() => toast({ message: 'Profile saved.', tone: 'info' })}>
        Info
      </Button>
      <Button onClick={() => toast({ message: 'Invite sent successfully.', tone: 'success' })}>
        Success
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ message: 'Connection is slow—retrying…', tone: 'warning' })}
      >
        Warning
      </Button>
      <Button
        variant="danger"
        onClick={() => toast({ message: 'Could not remove member.', tone: 'danger' })}
      >
        Danger
      </Button>
    </label>
  );
}

const meta: Meta = {
  title: 'Components/Toast',
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj;

export const Demo: Story = {
  render: () => <ToastDemo />,
};