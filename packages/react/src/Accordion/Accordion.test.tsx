import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Accordion } from './Accordion';

const items = [
  { id: 'one', title: 'Tokens', content: 'Shared colour and space scales.' },
  { id: 'two', title: 'React', content: 'Web primitives.' },
];

describe('Accordion', () => {
  it('opens a panel when the header is pressed', async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);

    const header = screen.getByRole('button', { name: /Tokens/i });
    expect(header).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Shared colour and space scales.')).not.toBeInTheDocument();

    await user.click(header);

    expect(header).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Shared colour and space scales.')).toBeInTheDocument();
  });

  it('keeps a single panel open unless allowMultiple is set', async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} defaultOpenIds={['one']} />);

    await user.click(screen.getByRole('button', { name: /React/i }));

    expect(screen.queryByText('Shared colour and space scales.')).not.toBeInTheDocument();
    expect(screen.getByText('Web primitives.')).toBeInTheDocument();
  });
});
