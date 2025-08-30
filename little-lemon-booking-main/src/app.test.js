import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import BookingForm from './BookingForm';

test('renders booking form', () => {
  render(<App />);
  expect(screen.getByText(/Little Lemon Reservations/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Name:/i)).toBeInTheDocument();
});

test('form validation works', () => {
  render(<BookingForm />);
  fireEvent.click(screen.getByText(/Book Table/i));
  expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
});