import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState } from './EmptyState';
import { Button } from '../Button/Button';

describe('EmptyState', () => {
  it('renders title, description, and action', () => {
    render(
      <EmptyState
        title="No components yet"
        description="Create a primitive to get started."
        action={<Button>Add component</Button>}
      />,
    );

    expect(screen.getByText('No components yet')).toBeInTheDocument();
    expect(screen.getByText('Create a primitive to get started.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add component' })).toBeInTheDocument();
  });
});
