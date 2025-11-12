import { describe, it, test, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { act } from '@testing-library/react';

import EventManifest, { EventInterface } from './eventManifestComponent';
import dayjs from 'dayjs';
import '@testing-library/jest-dom';

describe('EventManifest Component - TDD Sequence', () => {
  
  // Test 1: RED - Basic rendering (exists but incomplete)
  it('should render the component with all info labels', () => {
    render(<EventManifest />);
    
    // Check that all 6 "Huh" labels are rendered
    const labels = screen.getAllByText('Huh');
    expect(labels).toHaveLength(6);
    
    // Check that the action button exists
    const button = screen.getByRole('button', { name: /hey/i });
    expect(button).toBeInTheDocument();
  });

  // Test 2: GREEN - Modal opens and closes
  it('should open modal when button is clicked and close when backdrop is clicked', async () => {
    render(<EventManifest />);
    
    // Modal should not be visible initially
    expect(screen.queryByText('FIELD1')).not.toBeInTheDocument();
    
    // Click button to open modal
    const button = screen.getByRole('button', { name: /hey/i });
    fireEvent.click(button);
    
    // Modal content should now be visible
    expect(screen.getByText('FIELD1')).toBeInTheDocument();
    expect(screen.getByText('FIELD2')).toBeInTheDocument();
    expect(screen.getByText('DATE1')).toBeInTheDocument();
    
    // Click backdrop to close (MUI Modal closes on backdrop click)
    const backdrop = screen.getByRole('presentation').firstChild;
    fireEvent.click(backdrop as Element);
    
    // Modal should be closed
    await waitFor(() => {
      expect(screen.queryByText('FIELD1')).not.toBeInTheDocument();
    });
  });

  // Test 3: REFACTOR - Test with props passed in
  it('should render with custom event props', () => {
    const mockEvent: EventInterface = {
      id: 1,
      name: 'Test Event',
      location: 'Austin, TX',
      modalOne: {
        startWindow: [dayjs('2025-01-01T10:00'), dayjs('2025-01-01T11:00')],
        endWindow: [dayjs('2025-01-01T14:00'), dayjs('2025-01-01T15:00')],
        altitude: 5000,
        runtime: 1200
      }
    };
    
    render(<EventManifest props={mockEvent} />);
    
    // Component should render without crashing
    expect(screen.getByRole('button', { name: /hey/i })).toBeInTheDocument();
  });

  // Test 4: RED -> GREEN - Modal fields should update state
  it('should update altitude value when edited in modal', () => {
    render(<EventManifest />);
    
    // Open modal
    const button = screen.getByRole('button', { name: /hey/i });
    fireEvent.click(button);
    
    // Find the altitude input (first TextField)
    const altitudeInput = screen.getAllByRole('textbox')[0];
    
    // Verify initial value
    expect(altitudeInput).toHaveValue('1000');
    
    // Change the value
    fireEvent.change(altitudeInput, { target: { value: '2000' } });
    
    // Verify the value updated
    expect(altitudeInput).toHaveValue('2000');
  });

  // Test 5: REFACTOR - Multiple field updates
  it('should handle multiple field updates in modal', () => {
    render(<EventManifest />);
    
    // Open modal
    const button = screen.getByRole('button', { name: /hey/i });
    fireEvent.click(button);
    
    // Get all text inputs (altitude and runtime)
    const inputs = screen.getAllByRole('textbox');
    const altitudeInput = inputs[0];
    const runtimeInput = inputs[1];
    
    // Update altitude
    fireEvent.change(altitudeInput, { target: { value: '3000' } });
    expect(altitudeInput).toHaveValue('3000');
    
    // Update runtime
    fireEvent.change(runtimeInput, { target: { value: '900' } });
    expect(runtimeInput).toHaveValue('900');
    
    // Both values should be updated independently
    expect(altitudeInput).toHaveValue('3000');
    expect(runtimeInput).toHaveValue('900');
  });

  // BONUS Test 6: Edge case - Invalid number input
  it('should handle non-numeric input gracefully', () => {
    render(<EventManifest />);
    
    // Open modal
    const button = screen.getByRole('button', { name: /hey/i });
    fireEvent.click(button);
    
    // Get altitude input
    const altitudeInput = screen.getAllByRole('textbox')[0];
    
    // Try to enter invalid value
    fireEvent.change(altitudeInput, { target: { value: 'abc' } });
    
    // Component should not crash and handle NaN
    expect(altitudeInput).toBeInTheDocument();
  });
});