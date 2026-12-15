import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Modal } from '@folio-ds/react';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Demo: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Modal
          open={open}
          title="Publish release?"
          onClose={() => setOpen(false)}
          secondaryAction={{ label: 'Cancel', onClick: () => setOpen(false) }}
          primaryAction={{ label: 'Publish', onClick: () => setOpen(false) }}
        >
          This will tag v0.2.0 and update the Storybook docs site.
        </Modal>
      </>
    );
  },
};
