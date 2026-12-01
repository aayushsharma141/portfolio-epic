// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { SkillsSection } from './SkillsSection';

afterEach(cleanup);

describe('SkillsSection', () => {
  it('grounds the skill story in work history instead of self-scored percentages', () => {
    render(<SkillsSection />);

    expect(screen.getByRole('heading', { level: 2, name: /My work has never been just one thing/i })).toBeInTheDocument();

    const workHistory = screen.getByRole('complementary', { name: 'The thread through it all' });
    expect(within(workHistory).getByText('Loksatta Marathi Newspaper')).toBeInTheDocument();
    expect(within(workHistory).getByText('SY Pharma Machinery and Engineering')).toBeInTheDocument();
    expect(within(workHistory).getByText('Cross Angle Interior')).toBeInTheDocument();
    expect(within(workHistory).getByText('90%')).toBeInTheDocument();
    expect(within(workHistory).queryByText(/\b(?:70|75|80|85|95)%\b/)).not.toBeInTheDocument();
  });
});
