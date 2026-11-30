import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Timer from '../../client/src/components/Timer.jsx';

describe('timer', () => {
  it('starts from the time left on the server, not the full test time', () => {
    render(<Timer attempt={{ id: 1, minutes: 20, timeLeft: 180 }} />);
    expect(screen.getByText('3:00')).toBeInTheDocument();
  });
});
