// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Header } from './Header';

function CurrentLocation() {
  const location = useLocation();
  return <output data-testid="location">{location.pathname}{location.hash}</output>;
}

beforeAll(() => {
  Object.defineProperty(window, 'scrollTo', { configurable: true, value: vi.fn() });
});

function renderHeader(initialPath = '/contact') {
  return render(
    <MemoryRouter
      initialEntries={[initialPath]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Header />
      <CurrentLocation />
    </MemoryRouter>,
  );
}

afterEach(cleanup);

describe('Header navigation', () => {
  it('exposes menu state and closes the mobile menu with Escape', async () => {
    const user = userEvent.setup();
    renderHeader();

    const menuToggle = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(menuToggle);

    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    const closedToggle = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(closedToggle).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(closedToggle).toHaveFocus());
  });

  it('navigates section links to the home anchor and closes the menu', async () => {
    const user = userEvent.setup();
    renderHeader();
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));

    const mobileNav = within(screen.getByRole('navigation', { name: 'Mobile navigation' }));
    await user.click(mobileNav.getByRole('button', { name: 'About' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/#about');
    const closedToggle = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(closedToggle).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(closedToggle).toHaveFocus());
  });
});
