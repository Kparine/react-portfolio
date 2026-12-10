import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import AboutPage from './AboutPage';
import CaseStudyPage from './CaseStudyPage';
import ResumePage from './ResumePage';
import WorkPage from './WorkPage';
import { caseStudies } from './content';
import { v2Meta } from './meta';

afterEach(cleanup);

function renderAt(path: string, ui: ReactNode) {
  return render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);
}

describe('Work page', () => {
  it('lists every case study as a radio, with the first selected', () => {
    renderAt('/', <WorkPage />);
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(caseStudies.length);
    expect((radios[0] as HTMLInputElement).checked).toBe(true);
    for (const study of caseStudies) {
      expect(screen.getByRole('radio', { name: new RegExp(study.title) })).toBeTruthy();
    }
  });

  it('selects a project by click', () => {
    renderAt('/', <WorkPage />);
    const second = screen.getAllByRole<HTMLInputElement>('radio')[1];
    if (!second) throw new Error('expected two projects');
    fireEvent.click(second);
    expect(second.checked).toBe(true);
  });

  it('renders every summary and case-study link in the HTML, so they work without JavaScript', () => {
    renderAt('/', <WorkPage />);
    for (const study of caseStudies) {
      expect(screen.getByText(study.summary)).toBeTruthy();
      const link = screen.getByRole('link', {
        name: new RegExp(`Read the case study: ${study.title}`),
        hidden: true,
      });
      expect(link.getAttribute('href')).toBe(`/work/${study.slug}`);
    }
  });

  it('marks Work as the current page and links home to the v2 Work page', () => {
    renderAt('/', <WorkPage />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const work = within(nav).getByRole('link', { name: 'Work' });
    expect(work.getAttribute('aria-current')).toBe('page');
    expect(work.getAttribute('href')).toBe('/');
  });
});

describe('case study pages', () => {
  it.each(caseStudies)('$title renders its sections and links onward', (study) => {
    renderAt(`/work/${study.slug}`, <CaseStudyPage study={study} />);
    expect(screen.getByRole('heading', { level: 1, name: study.title })).toBeTruthy();
    for (const section of study.sections) {
      expect(screen.getByRole('heading', { level: 2, name: section.heading })).toBeTruthy();
    }
    expect(screen.getByRole('link', { name: '← All work' }).getAttribute('href')).toBe('/');
  });

  it('never ships placeholder copy', () => {
    const text = JSON.stringify(caseStudies);
    expect(text).not.toMatch(/TO CONFIRM|TODO|lorem/i);
  });
});

describe('About page', () => {
  it('credits the portrait and has a contact link', () => {
    renderAt('/about', <AboutPage />);
    expect(screen.getByRole('link', { name: /Skye Schillhammer/ }).getAttribute('href')).toBe(
      'https://www.instagram.com/skyeride/',
    );
    expect(screen.queryByText(/Paris Gore/)).toBeNull();
    expect(screen.getByRole('link', { name: 'Get in touch' }).getAttribute('href')).toMatch(/^mailto:/);
    const img = screen.getByRole('img');
    expect(img.getAttribute('alt')).toMatch(/Kevin Parine/);
  });
});

describe('Résumé page', () => {
  it('offers the PDF prominently and lists the most recent role first', () => {
    renderAt('/resume', <ResumePage />);
    const pdf = screen.getByRole('link', { name: /Download PDF/ });
    expect(pdf.getAttribute('rel')).toBe('noopener noreferrer');
    const roles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(roles[0]).toMatch(/FloQast/);
  });

  it('links roles to their case studies', () => {
    renderAt('/resume', <ResumePage />);
    expect(screen.getByRole('link', { name: /Case study: Artifact promotion/ }).getAttribute('href')).toBe(
      '/work/artifact-promotion',
    );
    expect(screen.getByRole('link', { name: /Case study: Hosted import maps/ }).getAttribute('href')).toBe(
      '/work/hosted-import-maps',
    );
  });

  it('groups the current role under Core AI, then Frontend Platform', () => {
    renderAt('/resume', <ResumePage />);
    const groups = screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent);
    expect(groups).toEqual(['Core AI', 'Frontend Platform']);
  });

  it('lists skills by group', () => {
    renderAt('/resume', <ResumePage />);
    const skills = within(screen.getByRole('region', { name: 'Skills' }));
    for (const label of ['Frontend:', 'Backend & DevOps:', 'AI:']) {
      expect(skills.getByText(label)).toBeTruthy();
    }
  });
});

describe('redirects', () => {
  it('sends the old import map case-study URL to its new slug', () => {
    const rules = readFileSync('public/_redirects', 'utf8');
    expect(rules).toMatch(/^\/work\/resource-map-updater\s+\/work\/hosted-import-maps\/\s+301!$/m);
    expect(caseStudies.map((study) => study.slug)).toContain('hosted-import-maps');
  });
});

describe('page metadata', () => {
  it('titles pages and lets search engines index them', () => {
    expect(v2Meta('About', 'x')).toContainEqual({ title: 'About · Kevin Parine' });
    expect(v2Meta('About', 'x')).not.toContainEqual(expect.objectContaining({ name: 'robots' }));
  });

  it('gives link previews an absolute 1200x630 image', () => {
    const tags = v2Meta('About', 'x');
    expect(tags).toContainEqual({ property: 'og:image', content: 'https://www.kevinparine.com/og-image.jpg' });
    expect(tags).toContainEqual({ property: 'og:image:width', content: '1200' });
    expect(tags).toContainEqual({ property: 'og:image:height', content: '630' });
    expect(tags).toContainEqual({ name: 'twitter:card', content: 'summary_large_image' });
  });
});
