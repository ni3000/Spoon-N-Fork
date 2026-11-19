import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the restaurant home page', () => {
  render(<App />);
  expect(screen.getByText(/Discover Delicious Food/i)).toBeInTheDocument();
});
