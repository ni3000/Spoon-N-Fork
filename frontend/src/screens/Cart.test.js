import React, { useEffect } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider, useDispatchCart } from '../components/ContextReducer';
import Cart from './Cart';

function CartWithInitialItem() {
  const dispatch = useDispatchCart();

  useEffect(() => {
    dispatch({
      type: 'ADD',
      id: 'test-item',
      name: 'Test item',
      qty: 2,
      size: 'half',
      price: 200
    });
  }, [dispatch]);

  return (
    <MemoryRouter>
      <Cart />
    </MemoryRouter>
  );
}

test('cart quantity controls update prices and remove an item when its quantity reaches zero', () => {
  render(
    <CartProvider>
      <CartWithInitialItem />
    </CartProvider>
  );

  const quantity = screen.getByLabelText('Test item quantity');
  expect(quantity).toHaveTextContent('2');
  expect(screen.getByText('Total: ₹200/-')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Remove Test item from cart' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Increase Test item quantity' }));
  expect(quantity).toHaveTextContent('3');
  expect(screen.getByText('Total: ₹300/-')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Decrease Test item quantity' }));
  fireEvent.click(screen.getByRole('button', { name: 'Decrease Test item quantity' }));
  expect(quantity).toHaveTextContent('1');
  expect(screen.getByText('Total: ₹100/-')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Decrease Test item quantity' }));
  expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeInTheDocument();
  expect(screen.queryByText('Test item')).not.toBeInTheDocument();
});
