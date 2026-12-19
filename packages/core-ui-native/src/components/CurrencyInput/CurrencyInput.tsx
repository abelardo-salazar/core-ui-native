import React, { forwardRef } from 'react';
import { type TextInput } from 'react-native';

import { NumberInput, type NumberInputProps } from '../NumberInput';

export interface CurrencyInputProps extends NumberInputProps {
  /** Currency symbol rendered as prefix or suffix. Defaults to `'$'`. */
  currencySymbol?: string;
  /** Optional ISO currency code (e.g. `'USD'`, `'VES'`, `'EUR'`). */
  currencyCode?: string;
  /** Position of the currency symbol. Defaults to `'prefix'`. */
  symbolPosition?: 'prefix' | 'suffix';
}

export const CurrencyInput = forwardRef<TextInput, CurrencyInputProps>(function CurrencyInput(
  {
    currencySymbol = '$',
    currencyCode,
    symbolPosition = 'prefix',
    precision = 2,
    allowNegative = false,
    prefix,
    suffix,
    ...rest
  },
  ref,
) {
  const resolvedPrefix = prefix ?? (symbolPosition === 'prefix' ? currencySymbol : undefined);
  const resolvedSuffix =
    suffix ?? (symbolPosition === 'suffix' ? (currencyCode ?? currencySymbol) : currencyCode);

  return (
    <NumberInput
      ref={ref}
      precision={precision}
      allowNegative={allowNegative}
      prefix={resolvedPrefix}
      suffix={resolvedSuffix}
      {...rest}
    />
  );
});
