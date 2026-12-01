// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { ImageWithLightbox } from './ImageWithLightbox';

beforeAll(() => {
  Object.defineProperty(window, 'scrollTo', { configurable: true, value: vi.fn() });
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  });
});

afterEach(cleanup);

const image = {
  id: 'sample',
  src: 'https://example.com/sample.jpg',
  alt: 'A mountain at sunrise',
  aspectRatio: 'landscape' as const,
};

describe('ImageWithLightbox', () => {
  it('can be opened with keyboard activation and announces its purpose', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<ImageWithLightbox image={image} onClick={onClick} />);

    const trigger = screen.getByRole('button', { name: 'Open image: A mountain at sunrise' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    trigger.focus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
