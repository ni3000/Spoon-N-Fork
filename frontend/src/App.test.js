import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [[{
      _id: 'chicken-tikka',
      name: 'Chicken Tikka',
      CategoryName: 'Starter',
      img: 'https://example.test/chicken-tikka.jpg',
      options: [{ half: '100', full: '180' }]
    }], [{ _id: 'starter', CategoryName: 'Starter' }]]
  });
});

afterEach(() => {
  global.fetch = originalFetch;
});

test('searches menu descriptions and shows the matching food description', async () => {
  render(<App />);

  const search = await screen.findByPlaceholderText('Search food, category, or description...');
  fireEvent.change(search, { target: { value: 'smoky spices' } });

  expect(await screen.findByText('Chicken Tikka')).toBeInTheDocument();
  expect(screen.getByText('Yogurt-marinated chicken grilled with smoky spices until tender.')).toBeInTheDocument();
});
