import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import Site2022, { meta } from './site-2022';

afterEach(cleanup);

describe('/2022 route', () => {
  it('renders the 2022 site', () => {
    render(
      <MemoryRouter initialEntries={['/2022']}>
        <Site2022 />
      </MemoryRouter>,
    );
    expect(screen.getByText('Image by Paris Gore (@parisgore)')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'View Resume' })).toBeTruthy();
  });

  it('stays out of search results', () => {
    const tags = meta({} as Parameters<typeof meta>[0]);
    expect(tags).toContainEqual({ title: 'Kevin Parine' });
    expect(tags).toContainEqual({ name: 'robots', content: 'noindex' });
  });
});
