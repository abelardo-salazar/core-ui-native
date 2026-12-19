import React, { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors, SpacingToken } from '../../tokens/theme';

export interface ScreenProps {
  children: ReactNode;
  /** Safe area edges to respect. Defaults to all edges. */
  edges?: readonly Edge[];
  /** Enables scrollable content with `keyboardShouldPersistTaps="handled"`. */
  scroll?: boolean;
  /** Enables `KeyboardAvoidingView`. Defaults to `true`. */
  keyboardAvoiding?: boolean;
  /** Spacing token for inner padding. Defaults to `'none'`. */
  padding?: SpacingToken;
  /** Semantic background color token. Defaults to `'base100'`. */
  backgroundColor?: keyof CoreUIColors;
  /** Enables pull-to-refresh when `scroll` is `true`. */
  refreshing?: boolean;
  /** Callback invoked on pull-to-refresh when `scroll` is `true`. */
  onRefresh?: () => void;
  /** Optional footer anchored at the bottom of the screen. */
  footer?: ReactNode;
  /** Additional style for the outer container. */
  style?: StyleProp<ViewStyle>;
  /** Additional style for the inner content container. */
  contentContainerStyle?: StyleProp<ViewStyle>;
  testID?: string;
}

const DEFAULT_EDGES: readonly Edge[] = ['top', 'right', 'bottom', 'left'];

export function Screen({
  children,
  edges = DEFAULT_EDGES,
  scroll = false,
  keyboardAvoiding = true,
  padding = 'none',
  backgroundColor = 'base100',
  refreshing = false,
  onRefresh,
  footer,
  style,
  contentContainerStyle,
  testID,
}: ScreenProps) {
  const { theme, isDark } = useTheme();
  const bgColor = theme.colors[backgroundColor];
  const padValue = theme.spacing[padding];

  const innerContent = scroll ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[{ padding: padValue }, styles.scrollContent, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        ) : undefined
      }
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, { padding: padValue }, contentContainerStyle]}>{children}</View>
  );

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.flex, { backgroundColor: bgColor }, style]}
      testID={testID}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={bgColor} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        enabled={keyboardAvoiding}
      >
        {innerContent}
        {footer}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
