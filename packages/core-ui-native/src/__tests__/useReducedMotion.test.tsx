import React from 'react';
import { AccessibilityInfo, Text } from 'react-native';
import { act, render, waitFor } from '@testing-library/react-native';

import { useReducedMotion } from '../hooks/useReducedMotion';

function TestConsumer() {
  const reducedMotion = useReducedMotion();
  return <Text testID="status">{String(reducedMotion)}</Text>;
}

describe('useReducedMotion', () => {
  const mockRemove = jest.fn();
  let changeListener: ((enabled: boolean) => void) | null = null;
  let isEnabledSpy: jest.SpyInstance;
  let addListenerSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    changeListener = null;
    isEnabledSpy = jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(false);
    addListenerSpy = jest
      .spyOn(AccessibilityInfo, 'addEventListener')
      .mockImplementation((eventName: string, handler: unknown) => {
        if (eventName === 'reduceMotionChanged') {
          changeListener = handler as (enabled: boolean) => void;
        }
        return {
          remove: mockRemove,
        } as unknown as ReturnType<typeof AccessibilityInfo.addEventListener>;
      });
  });

  afterEach(() => {
    isEnabledSpy.mockRestore();
    addListenerSpy.mockRestore();
  });

  it('defaults to false before the async query resolves', () => {
    isEnabledSpy.mockReturnValueOnce(new Promise(() => {}));
    const { getByTestId } = render(<TestConsumer />);
    expect(getByTestId('status').props.children).toBe('false');
  });

  it('updates to true when isReduceMotionEnabled resolves to true', async () => {
    isEnabledSpy.mockResolvedValueOnce(true);
    const { getByTestId } = render(<TestConsumer />);

    await waitFor(() => {
      expect(getByTestId('status').props.children).toBe('true');
    });
  });

  it('updates reactively when reduceMotionChanged fires', async () => {
    const { getByTestId } = render(<TestConsumer />);
    await waitFor(() => {
      expect(getByTestId('status').props.children).toBe('false');
    });
    expect(changeListener).not.toBeNull();

    act(() => {
      changeListener?.(true);
    });
    expect(getByTestId('status').props.children).toBe('true');

    act(() => {
      changeListener?.(false);
    });
    expect(getByTestId('status').props.children).toBe('false');
  });

  it('removes the event listener on unmount', () => {
    isEnabledSpy.mockReturnValueOnce(new Promise(() => {}));
    const { unmount } = render(<TestConsumer />);
    unmount();
    expect(mockRemove).toHaveBeenCalledTimes(1);
  });
});
