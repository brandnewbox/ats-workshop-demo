import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { findQuestion, renderAttempt } from '../support/harness.jsx';

describe('answers on the question screens', () => {
  it('keeps the answer after Back', async () => {
    const { user } = await renderAttempt((id) => `/test/${id}/q/3`);
    await findQuestion(3, 8);

    await user.click(screen.getAllByRole('radio')[2]);
    await user.click(screen.getByRole('button', { name: 'Back' }));
    await findQuestion(2, 8);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await findQuestion(3, 8);

    expect(screen.getAllByRole('radio')[2]).toBeChecked();
  });

  it('keeps the answer after Help', async () => {
    const { user } = await renderAttempt((id) => `/test/${id}/q/1`);
    await findQuestion(1, 8);

    await user.click(screen.getAllByRole('radio')[2]);
    await user.click(screen.getByRole('link', { name: /Help/ }));
    await user.click(await screen.findByRole('button', { name: /Begin/ }));
    await findQuestion(1, 8);

    expect(screen.getAllByRole('radio')[2]).toBeChecked();
  });

  it('returns to the same question after Help', async () => {
    const { user } = await renderAttempt((id) => `/test/${id}/q/3`);
    await findQuestion(3, 8);

    await user.click(screen.getAllByRole('radio')[1]);
    await user.click(screen.getByRole('link', { name: /Help/ }));
    await user.click(await screen.findByRole('button', { name: /Begin/ }));
    await findQuestion(3, 8);

    expect(screen.getAllByRole('radio')[1]).toBeChecked();
  });
});
