// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { HeroSection } from './HeroSection';

afterEach(cleanup);

describe('HeroSection', () => {
  it('introduces Aayush through his actual work and offers clear next steps', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <HeroSection />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /I make work run smoother.*Then build what comes next/i })).toBeInTheDocument();
    expect(screen.getByText(/market research and payroll to running office systems/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /See selected work/i })).toHaveAttribute('href', '/portfolio');
    expect(screen.getByRole('link', { name: /Get in touch/i })).toHaveAttribute('href', '/contact');
  });
});
