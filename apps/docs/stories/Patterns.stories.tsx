import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Divider,
  ListItem,
  Modal,
  Switch,
  TextField,
} from '@folio-ds/react';

const meta: Meta = {
  title: 'Patterns/Common flows',
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj;

export const LoginForm: Story = {
  render: () => (
    <Card style={{ width: 360, padding: 24 }}>
      <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>Sign in</h2>
      <p style={{ margin: '0 0 24px', color: 'var(--folio-semantic-fgMuted)', fontSize: 14 }}>
        Use your work email to continue.
      </p>
      <form
        style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        onSubmit={(e) => e.preventDefault()}
      >
        <TextField label="Email" type="email" placeholder="you@company.com" autoComplete="email" />
        <TextField label="Password" type="password" autoComplete="current-password" />
        <Button type="submit">Continue</Button>
      </form>
    </Card>
  ),
};

export const SettingsList: Story = {
  render: function SettingsListDemo() {
    const [marketing, setMarketing] = useState(true);
    const [digest, setDigest] = useState(false);

    return (
      <Card style={{ width: 420, padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px' }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Notifications</h2>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--folio-semantic-fgMuted)' }}>
            Choose what we send to your inbox.
          </p>
        </div>
        <Divider />
        <ListItem
          title="Product updates"
          subtitle="Major releases and changelog highlights"
          trailing={
            <Switch
              label="Product updates"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
            />
          }
        />
        <Divider />
        <ListItem
          title="Weekly digest"
          subtitle="Usage summary every Monday"
          trailing={
            <Switch
              label="Weekly digest"
              checked={digest}
              onChange={(e) => setDigest(e.target.checked)}
            />
          }
        />
        <Divider />
        <ListItem
          title="Account"
          subtitle="Wajid Ali"
          leading={<Avatar name="Wajid Ali" size="sm" />}
          trailing={<Badge tone="success">Active</Badge>}
          interactive
          onPress={() => undefined}
        />
      </Card>
    );
  },
};

export const ConfirmModal: Story = {
  render: function ConfirmModalDemo() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Delete project
        </Button>
        <Modal
          open={open}
          title="Delete project?"
          onClose={() => setOpen(false)}
          secondaryAction={{ label: 'Cancel', onClick: () => setOpen(false) }}
          primaryAction={{
            label: 'Delete',
            onClick: () => setOpen(false),
          }}
        >
          This removes all environments and cannot be undone. Type the project name to confirm in a
          production app.
        </Modal>
      </>
    );
  },
};