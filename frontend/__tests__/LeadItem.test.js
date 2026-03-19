import { render, screen, fireEvent } from '@testing-library/react';
import LeadItem from '../components/LeadItem';

describe('LeadItem', () => {
  const mockLead = {
    _id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    status: 'New',
    createdAt: new Date().toISOString()
  };
  const mockEdit = jest.fn();
  const mockDelete = jest.fn();

  test('renders lead information', () => {
    render(
      <table>
        <tbody>
          <LeadItem lead={mockLead} onEdit={mockEdit} onDelete={mockDelete} />
        </tbody>
      </table>
    );
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  test('calls onEdit when edit button is clicked', () => {
    render(
      <table>
        <tbody>
          <LeadItem lead={mockLead} onEdit={mockEdit} onDelete={mockDelete} />
        </tbody>
      </table>
    );
    const editBtn = screen.getByTitle('Edit Lead');
    fireEvent.click(editBtn);
    expect(mockEdit).toHaveBeenCalled();
  });

  test('calls onDelete when delete button is clicked and confirmed', () => {
    window.confirm = jest.fn(() => true);
    render(
      <table>
        <tbody>
          <LeadItem lead={mockLead} onEdit={mockEdit} onDelete={mockDelete} />
        </tbody>
      </table>
    );
    const deleteBtn = screen.getByTitle('Delete Lead');
    fireEvent.click(deleteBtn);
    expect(window.confirm).toHaveBeenCalled();
    expect(mockDelete).toHaveBeenCalled();
  });
});
