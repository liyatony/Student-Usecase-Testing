import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import StudentForm from '../components/StudentForm';

describe('StudentForm Component', () => {

  // 1. Component Rendering
  it('renders all input fields and submit button', () => {
    render(<StudentForm />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  // 2. Accepts valid input
  it('accepts valid input in all fields', () => {
    render(<StudentForm />);
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/age/i), { target: { value: '20' } });

    expect(screen.getByLabelText(/name/i).value).toBe('John Doe');
    expect(screen.getByLabelText(/email/i).value).toBe('john@example.com');
    expect(screen.getByLabelText(/age/i).value).toBe('20');
  });

  // 3. Displays validation errors for invalid input
  it('shows validation errors when fields are invalid', async () => {
    render(<StudentForm />);
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
      expect(screen.getByText('Email is required')).toBeInTheDocument();
      expect(screen.getByText('Age is required')).toBeInTheDocument();
    });
  });

  it('shows validation error for invalid email and age', async () => {
    render(<StudentForm />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'invalid' } });
    fireEvent.change(screen.getByLabelText(/age/i), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));

    await waitFor(() => {
      expect(screen.getByText('Email must be valid')).toBeInTheDocument();
      expect(screen.getByText('Age must be greater than 5')).toBeInTheDocument();
    });
  });

  // 4. Submits data correctly
  it('submits successfully when all fields are valid', async () => {
    const consoleSpy = vi.spyOn(console, 'log');
    render(<StudentForm />);
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/age/i), { target: { value: '20' } });
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));

    await waitFor(() => {
      expect(screen.getByText('Student registered successfully!')).toBeInTheDocument();
      expect(consoleSpy).toHaveBeenCalledWith(
        'Form submitted successfully:',
        { name: 'John Doe', email: 'john@example.com', age: '20' }
      );
    });

    consoleSpy.mockRestore();
  });

});
