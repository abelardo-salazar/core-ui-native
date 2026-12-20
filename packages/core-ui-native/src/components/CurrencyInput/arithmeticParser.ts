export type ArithmeticParseError = 'empty' | 'syntax' | 'division_by_zero' | 'overflow';

export type ArithmeticParseResult =
  { ok: true; value: number } | { ok: false; error: ArithmeticParseError };

/**
 * Pure recursive-descent parser for basic arithmetic expressions.
 * Supports `+`, `-`, `*`, `/`, `×`, `÷`, parentheses, decimals (`.` or `,`), and unary `+/-`.
 * Never uses `eval` or `new Function`.
 */
export function evaluateArithmeticExpression(input: string): ArithmeticParseResult {
  const normalized = input
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/,/g, '.')
    .replace(/\s+/g, '');

  if (normalized.length === 0) {
    return { ok: false, error: 'empty' };
  }

  let index = 0;

  const peek = (): string | undefined => normalized[index];

  const parseExpression = (): ArithmeticParseResult => {
    let left = parseTerm();
    if (!left.ok) {
      return left;
    }

    while (peek() === '+' || peek() === '-') {
      const op = normalized[index];
      index += 1;
      const right = parseTerm();
      if (!right.ok) {
        return right;
      }
      const next: number = op === '+' ? left.value + right.value : left.value - right.value;
      if (!Number.isFinite(next)) {
        return { ok: false, error: 'overflow' };
      }
      left = { ok: true, value: next };
    }

    return left;
  };

  const parseTerm = (): ArithmeticParseResult => {
    let left = parseUnary();
    if (!left.ok) {
      return left;
    }

    while (peek() === '*' || peek() === '/') {
      const op = normalized[index];
      index += 1;
      const right = parseUnary();
      if (!right.ok) {
        return right;
      }
      if (op === '/') {
        if (right.value === 0) {
          return { ok: false, error: 'division_by_zero' };
        }
        const next: number = left.value / right.value;
        if (!Number.isFinite(next)) {
          return { ok: false, error: 'overflow' };
        }
        left = { ok: true, value: next };
      } else {
        const next: number = left.value * right.value;
        if (!Number.isFinite(next)) {
          return { ok: false, error: 'overflow' };
        }
        left = { ok: true, value: next };
      }
    }

    return left;
  };

  const parseUnary = (): ArithmeticParseResult => {
    const ch = peek();
    if (ch === '+' || ch === '-') {
      index += 1;
      const operand = parseUnary();
      if (!operand.ok) {
        return operand;
      }
      const value = ch === '-' ? -operand.value : operand.value;
      return { ok: true, value: Object.is(value, -0) ? 0 : value };
    }
    return parsePrimary();
  };

  const parsePrimary = (): ArithmeticParseResult => {
    const ch = peek();

    if (ch === '(') {
      index += 1;
      const inner = parseExpression();
      if (!inner.ok) {
        return inner;
      }
      if (peek() !== ')') {
        return { ok: false, error: 'syntax' };
      }
      index += 1;
      return inner;
    }

    if (ch !== undefined && ((ch >= '0' && ch <= '9') || ch === '.')) {
      const start = index;
      let hasDot = false;
      let hasDigit = false;

      while (index < normalized.length) {
        const c = normalized[index];
        if (c !== undefined && c >= '0' && c <= '9') {
          hasDigit = true;
          index += 1;
        } else if (c === '.' && !hasDot) {
          hasDot = true;
          index += 1;
        } else {
          break;
        }
      }

      if (!hasDigit) {
        return { ok: false, error: 'syntax' };
      }

      const raw = normalized.slice(start, index);
      const parsed = Number(raw);
      if (!Number.isFinite(parsed)) {
        return { ok: false, error: 'overflow' };
      }
      return { ok: true, value: parsed };
    }

    return { ok: false, error: 'syntax' };
  };

  const result = parseExpression();
  if (!result.ok) {
    return result;
  }

  if (index !== normalized.length) {
    return { ok: false, error: 'syntax' };
  }

  return result;
}
