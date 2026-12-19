import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface AccordionSingleProps {
  /** Single-item expansion mode. Defaults to `'single'`. */
  type?: 'single';
  /** Controlled expanded item value. */
  value?: string;
  /** Initial expanded item value for uncontrolled mode. */
  defaultValue?: string;
  /** Called when the expanded item changes. */
  onValueChange?: (value: string | undefined) => void;
  /** Allows collapsing the currently open item. Defaults to `true`. */
  collapsible?: boolean;
}

export interface AccordionMultipleProps {
  /** Multiple-item expansion mode. */
  type: 'multiple';
  /** Controlled expanded item values. */
  value?: readonly string[];
  /** Initial expanded item values for uncontrolled mode. */
  defaultValue?: readonly string[];
  /** Called when the expanded items change. */
  onValueChange?: (value: string[]) => void;
}

export type AccordionProps = (AccordionSingleProps | AccordionMultipleProps) & {
  /** Disables all items in the accordion. */
  disabled?: boolean;
  /** AccordionItem children. */
  children: ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
};

interface AccordionContextValue {
  isExpanded: (itemValue: string) => boolean;
  toggleItem: (itemValue: string) => void;
  disabled: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

interface AccordionItemContextValue {
  value: string;
  expanded: boolean;
  disabled: boolean;
}

const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

export function Accordion(props: AccordionProps) {
  const { disabled = false, children, style, testID } = props;

  const [internalSingle, setInternalSingle] = useState<string | undefined>(
    props.type !== 'multiple' ? props.defaultValue : undefined,
  );
  const [internalMultiple, setInternalMultiple] = useState<string[]>(
    props.type === 'multiple' ? [...(props.defaultValue ?? [])] : [],
  );

  const isExpanded = (itemValue: string): boolean => {
    if (props.type === 'multiple') {
      const current = props.value !== undefined ? props.value : internalMultiple;
      return current.includes(itemValue);
    }
    const current = props.value !== undefined ? props.value : internalSingle;
    return current === itemValue;
  };

  const toggleItem = (itemValue: string): void => {
    if (disabled) {
      return;
    }

    if (props.type === 'multiple') {
      const isControlled = props.value !== undefined;
      const current = isControlled ? [...(props.value ?? [])] : internalMultiple;
      const next = current.includes(itemValue)
        ? current.filter((v) => v !== itemValue)
        : [...current, itemValue];
      if (!isControlled) {
        setInternalMultiple(next);
      }
      props.onValueChange?.(next);
      return;
    }

    const isControlled = props.value !== undefined;
    const current = isControlled ? props.value : internalSingle;
    const collapsible = props.collapsible ?? true;
    const next = current === itemValue ? (collapsible ? undefined : current) : itemValue;
    if (!isControlled) {
      setInternalSingle(next);
    }
    props.onValueChange?.(next);
  };

  return (
    <AccordionContext.Provider value={{ isExpanded, toggleItem, disabled }}>
      <View testID={testID} style={[styles.root, style]}>
        {children}
      </View>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps {
  /** Unique value identifying this item within the Accordion. */
  value: string;
  /** Disables interaction for this item. */
  disabled?: boolean;
  /** AccordionTrigger and AccordionContent children. */
  children: ReactNode;
  /** Optional item container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function AccordionItem({
  value,
  disabled = false,
  children,
  style,
  testID,
}: AccordionItemProps) {
  const { theme } = useTheme();
  const ctx = useContext(AccordionContext);

  if (!ctx) {
    throw new Error('AccordionItem must be used within an Accordion.');
  }

  const expanded = ctx.isExpanded(value);
  const itemDisabled = ctx.disabled || disabled;

  return (
    <AccordionItemContext.Provider value={{ value, expanded, disabled: itemDisabled }}>
      <View
        testID={testID}
        style={[
          styles.item,
          {
            borderBottomColor: theme.colors.base300,
          },
          style,
        ]}
      >
        {children}
      </View>
    </AccordionItemContext.Provider>
  );
}

export interface AccordionTriggerProps {
  /** Trigger label or custom header content. */
  children: ReactNode;
  /** Optional supporting subtitle below the label. */
  subtitle?: string;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Disables this trigger. */
  disabled?: boolean;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Optional trigger style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function AccordionTrigger({
  children,
  subtitle,
  icon,
  disabled = false,
  accessibilityLabel,
  style,
  testID,
}: AccordionTriggerProps) {
  const { theme } = useTheme();
  const accordionCtx = useContext(AccordionContext);
  const itemCtx = useContext(AccordionItemContext);

  if (!accordionCtx || !itemCtx) {
    throw new Error('AccordionTrigger must be used within an AccordionItem.');
  }

  const isDisabled = itemCtx.disabled || disabled;

  return (
    <Pressable
      testID={testID}
      disabled={isDisabled}
      onPress={isDisabled ? undefined : () => accordionCtx.toggleItem(itemCtx.value)}
      accessibilityRole="button"
      accessibilityLabel={
        accessibilityLabel ?? (typeof children === 'string' ? children : undefined)
      }
      accessibilityState={{ expanded: itemCtx.expanded, disabled: isDisabled }}
      style={({ pressed }) => [
        styles.trigger,
        {
          minHeight: theme.metrics.minTouchTarget,
          paddingVertical: theme.spacing.md,
          gap: theme.spacing.sm,
          backgroundColor: pressed && !isDisabled ? theme.colors.base200 : 'transparent',
        },
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {icon ? <View style={styles.iconSlot}>{icon}</View> : null}

      <View style={styles.triggerText}>
        {typeof children === 'string' ? (
          <Typography variant="body" weight="medium" color="baseContent">
            {children}
          </Typography>
        ) : (
          children
        )}
        {subtitle ? (
          <Typography variant="caption" color="baseContentMuted">
            {subtitle}
          </Typography>
        ) : null}
      </View>

      <Typography
        variant="bodySm"
        color="baseContentMuted"
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={{
          transform: [{ rotate: itemCtx.expanded ? '180deg' : '0deg' }],
        }}
      >
        ▾
      </Typography>
    </Pressable>
  );
}

export interface AccordionContentProps {
  /** Collapsible panel content. */
  children: ReactNode;
  /** Optional content container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function AccordionContent({ children, style, testID }: AccordionContentProps) {
  const { theme } = useTheme();
  const itemCtx = useContext(AccordionItemContext);

  if (!itemCtx) {
    throw new Error('AccordionContent must be used within an AccordionItem.');
  }

  if (!itemCtx.expanded) {
    return null;
  }

  return (
    <View
      testID={testID}
      style={[
        styles.content,
        {
          paddingBottom: theme.spacing.md,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
  },
  item: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  triggerText: {
    flex: 1,
    gap: 2,
  },
  content: {
    width: '100%',
  },
  disabled: {
    opacity: 0.45,
  },
});
