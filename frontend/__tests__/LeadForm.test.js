import { render, screen, fireEvent, act } from '@testing-library/react';
import LeadForm from '../components/LeadForm';

describe('LeadForm', () => {
  const mockSubmit = jest.fn(() => Promise.resolve({ success: true }));

  test('renders form fields', () => {
    render(<LeadForm onSubmit={mockSubmit} />);
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Pipeline Stage/i)).toBeInTheDocument();
  });

  test('calls onSubmit with form data', async () => {
    render(<LeadForm onSubmit={mockSubmit} />);
    
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'john@example.com' } });
    
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Add to Pipeline/i }));
    });
    
    expect(mockSubmit).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'john@example.com',
      status: 'New'
    });
  });

  test('pre-fills data when editing', () => {
    const initialData = { name: 'Edit Me', email: 'edit@example.com', status: 'Engaged' };
    render(<LeadForm onSubmit={mockSubmit} initialData={initialData} />);
    
    expect(screen.getByLabelText(/Full Name/i).value).toBe('Edit Me');
    expect(screen.getByLabelText(/Email Address/i).value).toBe('edit@example.com');
    expect(screen.getByLabelText(/Pipeline Stage/i).value).toBe('Engaged');
  });
});
