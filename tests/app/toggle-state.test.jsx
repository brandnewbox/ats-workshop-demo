import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../support/harness.jsx';

describe('toggle button state', () => {
  it('says which practice filter is on', async () => {
    const { user } = await renderApp('/practice');
    await screen.findByText('Grade 10 ELA Practice');

    await user.click(screen.getByRole('button', { name: 'Math' }));
    expect(screen.getByRole('button', { name: 'Math' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'All subjects' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('says which result filter is on', async () => {
    const { user } = await renderApp('/results/2');
    await screen.findByRole('heading', { name: 'Grade 10 ELA Practice' });

    await user.click(screen.getByRole('button', { name: 'Incorrect' }));
    expect(screen.getByRole('button', { name: 'Incorrect' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'false');
  });
});
