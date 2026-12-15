import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders updated profile details and core sections', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Rahul Shinde/i);
  expect(screen.getAllByText(/Crest Data/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Object-Storage/i)).toBeInTheDocument();
  expect(screen.getByText(/283 Solved/i)).toBeInTheDocument();
});

test('includes only LinkedIn, GitHub, LeetCode, and HackerRank platform links', () => {
  render(<App />);

  const links = screen.getAllByRole('link').map((el) => el.getAttribute('href') || '');
  expect(links.some((href) => href.includes('github.com/Rahul2570089'))).toBe(true);
  expect(links.some((href) => href.includes('linkedin.com/in/rahul-shinde-b8b7351b9'))).toBe(true);
  expect(links.some((href) => href.includes('leetcode.com/u/rs2570089'))).toBe(true);
  expect(links.some((href) => href.includes('hackerrank.com/profile/rahul_226'))).toBe(true);

  const removedDomains = ['codechef.com', 'geeksforgeeks.org', 'instagram.com', 'twitter.com', 'reddit.com', 'medium.com'];
  removedDomains.forEach((domain) => {
    expect(links.some((href) => href.includes(domain))).toBe(false);
  });
});

test('filters projects by category tab', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('tab', { name: /Systems & Cloud/i }));
  expect(screen.getByText(/Object-Storage/i)).toBeInTheDocument();
  expect(screen.queryByText(/Multimodal Product Search/i)).not.toBeInTheDocument();
});
