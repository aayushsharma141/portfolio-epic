// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { afterAll, beforeAll, afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentType } from 'react';

let ContactForm: ComponentType;

beforeAll(async () => {
  // Radix Select relies on pointer-capture APIs that jsdom does not implement.
  HTMLElement.prototype.hasPointerCapture ??= () => false;
  HTMLElement.prototype.setPointerCapture ??= () => undefined;
  HTMLElement.prototype.releasePointerCapture ??= () => undefined;
  HTMLElement.prototype.scrollIntoView ??= () => undefined;
  vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'https://formspree.io/f/test-endpoint');
  ({ ContactForm } = await import('./ContactForm'));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

afterAll(() => {
  vi.unstubAllEnvs();
});

async function completeValidForm() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Name'), 'Aayush Sharma');
  await user.type(screen.getByLabelText('Email'), 'aayush@example.com');
  await user.click(screen.getByRole('combobox'));
  await user.click(await screen.findByRole('option', { name: 'Website development' }));
  await user.type(screen.getByLabelText('Message'), 'I would like to discuss a website project.');
  await user.click(screen.getByRole('button', { name: 'Send Message' }));
}

describe('ContactForm', () => {
  it('sends validated inquiries to the configured HTTPS endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    render(<ContactForm />);

    await completeValidForm();

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Message sent'));
    expect(fetchMock).toHaveBeenCalledWith(
      'https://formspree.io/f/test-endpoint',
      expect.objectContaining({ method: 'POST' }),
    );
    expect(fetchMock.mock.calls[0][1].body).toContain('aayush@example.com');

    await userEvent.setup().click(screen.getByRole('button', { name: 'Send another message' }));
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
  });

  it('shows an error rather than success when the provider rejects the inquiry', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    render(<ContactForm />);

    await completeValidForm();

    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to send the message');
    expect(screen.queryByText('Message sent')).not.toBeInTheDocument();
  });

  it('blocks invalid input before submitting', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole('button', { name: 'Send Message' }));

    expect(await screen.findByText('Name must be at least 2 characters')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
