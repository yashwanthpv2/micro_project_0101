import { render, screen } from '@testing-library/react';
import App from './App';

test('renders credit card details form', () => {
  render(<App />);
  const labelElement = screen.getByText(/Cardholder Name/i);
  expect(labelElement).toBeInTheDocument();
});

