import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  it('exposes the current value to assistive tech', () => {
    render(<ProgressBar value={40} max={100} label="Upload" />);
    const bar = screen.getByRole('progressbar', { name: 'Upload' });
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('clamps overflow values', () => {
    render(<ProgressBar value={150} max={100} label="Upload" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });

  it('renders the filled bar at the expected width', () => {
    const { container } = render(<ProgressBar value={25} max={100} label="Upload" />);
    const fill = container.querySelector('.folio-progress__bar') as HTMLElement;
    expect(fill.style.width).toBe('25%');
  });
});
