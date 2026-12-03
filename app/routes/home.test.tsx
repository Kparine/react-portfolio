import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import Home, { meta } from './home';

afterEach(cleanup);

describe('home route', () => {
  it('renders the Work page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Selected work' })).toBeTruthy();
  });

  it('is indexable, with a title and description', () => {
    const tags = meta({} as Parameters<typeof meta>[0]);
    expect(tags).toContainEqual({ title: 'Kevin Parine · Senior Software Engineer' });
    expect(tags).toContainEqual(expect.objectContaining({ name: 'description' }));
    expect(tags).not.toContainEqual(expect.objectContaining({ name: 'robots' }));
  });
});
