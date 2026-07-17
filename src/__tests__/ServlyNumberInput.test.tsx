import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

const { hapticOnReject, useServlyNumberInputHaptics } = vi.hoisted(() => {
  const onReject = vi.fn();
  return {
    hapticOnReject: onReject,
    useServlyNumberInputHaptics: vi.fn(() => ({
      engine: {},
      handlers: { onReject },
    })),
  };
});

vi.mock('../extensions/haptics/react', () => ({ useServlyNumberInputHaptics }));

import { ServlyNumberInput } from '../ServlyNumberInput';
import type { ServlyDraggableNumberInputProps } from '../types';

const BoundaryDraggable = ({ value, max, onChange, onDragStart, onDragEnd, children }: ServlyDraggableNumberInputProps) => (
  <button
    type="button"
    data-testid="boundary-drag"
    onClick={() => {
      onDragStart?.();
      onChange(Math.min(max ?? Number.POSITIVE_INFINITY, value + 10));
      onDragEnd?.();
    }}
  >
    {children}
  </button>
);

describe('ServlyNumberInput styled entrypoint', () => {
  it('enables built-in haptics by default and supports opting out', () => {
    const { rerender } = render(<ServlyNumberInput value={12} />);

    expect(useServlyNumberInputHaptics).toHaveBeenLastCalledWith({ enabled: true });

    rerender(<ServlyNumberInput value={12} haptics={false} />);

    expect(useServlyNumberInputHaptics).toHaveBeenLastCalledWith({ enabled: false });
  });

  it('routes bounded numeric rejection through the built-in haptic handler', async () => {
    const user = userEvent.setup();
    hapticOnReject.mockClear();

    render(
      <ServlyNumberInput
        value={100}
        min={0}
        max={100}
        prefixLabelText="W"
        suffixOptionList={[{ value: 'px', type: 'metric', label: 'Pixels' }]}
        unitOfMeasurement="px"
        adapters={{ DraggableNumberInput: BoundaryDraggable }}
      />
    );

    await user.click(screen.getByTestId('boundary-drag'));

    expect(hapticOnReject).toHaveBeenCalledWith(expect.objectContaining({ reason: 'max', suffix: 'px' }));
  });
});
