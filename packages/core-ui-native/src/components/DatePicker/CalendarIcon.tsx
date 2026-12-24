import React from 'react';
import { StyleSheet, View } from 'react-native';

export interface CalendarIconProps {
  /** Stroke/glyph color matching the field contrast state. */
  color: string;
  /** Optional test identifier. */
  testID?: string;
}

/**
 * Pure React Native 18x18 calendar glyph with no external icon dependency.
 */
export function CalendarIcon({ color, testID }: CalendarIconProps) {
  return (
    <View
      testID={testID}
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={styles.root}
    >
      <View style={styles.pinsRow}>
        <View style={[styles.pin, { backgroundColor: color }]} />
        <View style={[styles.pin, { backgroundColor: color }]} />
      </View>
      <View style={[styles.frame, { borderColor: color }]}>
        <View style={[styles.headerBar, { backgroundColor: color }]} />
        <View style={styles.dotsRow}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <View style={[styles.dot, { backgroundColor: color }]} />
          <View style={[styles.dot, { backgroundColor: color }]} />
        </View>
        <View style={styles.dotsRow}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <View style={[styles.dot, { backgroundColor: color }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  pinsRow: {
    width: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: -1,
    zIndex: 1,
  },
  pin: {
    width: 1.5,
    height: 3.5,
    borderRadius: 1,
  },
  frame: {
    width: 16,
    height: 14,
    borderWidth: 1.5,
    borderRadius: 2.5,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 2,
  },
  headerBar: {
    width: '100%',
    height: 2.5,
  },
  dotsRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 2.5,
    gap: 2,
  },
  dot: {
    width: 2,
    height: 2,
    borderRadius: 1,
  },
});
