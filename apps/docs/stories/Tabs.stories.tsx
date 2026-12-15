import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from '@folio-ds/react';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState('overview');
    return (
      <div style={{ width: 420 }}>
        <Tabs
          value={value}
          onValueChange={setValue}
          items={[
            { id: 'overview', label: 'Overview' },
            { id: 'api', label: 'API' },
            { id: 'changelog', label: 'Changelog' },
          ]}
        />
        <p style={{ marginTop: 16 }}>Selected: {value}</p>
      </div>
    );
  },
};
