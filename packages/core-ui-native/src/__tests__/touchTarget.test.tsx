import React from 'react';
import { render } from '@testing-library/react-native';

import { CoreUIProvider } from '../theme/CoreUIProvider';
import { Button } from '../components/Button';
import { Chip } from '../components/Chip';
import { CopyButton } from '../components/CopyButton';
import { Toggle } from '../components/Toggle';
import { VisualRadioGroup } from '../components/VisualRadioGroup';

describe('Compact control touch targets (44x44pt minimum)', () => {
  it('applies automatic hitSlop on Button size="sm" and CopyButton', () => {
    const { getByTestId } = render(
      <CoreUIProvider>
        <Button testID="btn-sm" size="sm">
          Small
        </Button>
        <Button testID="btn-md" size="md">
          Medium
        </Button>
        <CopyButton testID="copy-btn" value="hello" />
      </CoreUIProvider>,
    );

    expect(getByTestId('btn-sm').props.hitSlop).toEqual({
      top: 4,
      bottom: 4,
      left: 4,
      right: 4,
    });
    expect(getByTestId('btn-md').props.hitSlop).toBeUndefined();
    expect(getByTestId('copy-btn').props.hitSlop).toEqual({
      top: 4,
      bottom: 4,
      left: 4,
      right: 4,
    });
  });

  it('applies automatic hitSlop on Chip and Toggle size="sm"', () => {
    const { getByTestId } = render(
      <CoreUIProvider>
        <Chip testID="chip" label="Tag" onPress={() => {}} />
        <Toggle testID="toggle-sm" size="sm">
          T
        </Toggle>
      </CoreUIProvider>,
    );

    expect(getByTestId('chip').props.hitSlop).toEqual({
      top: 4,
      bottom: 4,
      left: 4,
      right: 4,
    });
    expect(getByTestId('toggle-sm').props.hitSlop).toEqual({
      top: 4,
      bottom: 4,
      left: 4,
      right: 4,
    });
  });

  it('applies automatic hitSlop on VisualRadioGroup pills and collapse toggle', () => {
    const options = Array.from({ length: 6 }, (_, i) => ({
      value: `opt-${i}`,
      label: `Option ${i}`,
    }));

    const { getByTestId } = render(
      <CoreUIProvider>
        <VisualRadioGroup
          testID="vrg"
          variant="pills"
          options={options}
          maxVisible={3}
          defaultValue="opt-0"
        />
      </CoreUIProvider>,
    );

    expect(getByTestId('vrg-option-opt-0').props.hitSlop).toEqual({
      top: 4,
      bottom: 4,
      left: 4,
      right: 4,
    });
    expect(getByTestId('vrg-toggle').props.hitSlop).toEqual({
      top: 6,
      bottom: 6,
      left: 6,
      right: 6,
    });
  });
});
