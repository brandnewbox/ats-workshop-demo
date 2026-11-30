import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../support/harness.jsx';

describe('support toggles', () => {
  it('are buttons that say whether they are on', async () => {
    const { user } = await renderApp('/supports', { as: 'student2' });
    const readAloud = await screen.findByRole('button', { name: 'Read aloud' });
    expect(readAloud).toHaveAttribute('aria-pressed', 'true');

    await user.click(readAloud);
    expect(readAloud).toHaveAttribute('aria-pressed', 'false');
  });
});
