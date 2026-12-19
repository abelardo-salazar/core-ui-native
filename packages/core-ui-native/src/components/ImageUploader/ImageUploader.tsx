import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Button } from '../Button';
import { Image } from '../Image';
import { Progress } from '../Progress';
import { Typography } from '../Typography';
import { FieldContainer } from '../_internal/FieldContainer';

export type ImageUploaderItemStatus = 'idle' | 'uploading' | 'done' | 'error';

export interface ImageUploaderItem {
  /** Unique item identifier. */
  id: string;
  /** Image source URI. */
  uri: string;
  /** Optional file name. */
  name?: string;
  /** Upload status. Defaults to `'done'`. */
  status?: ImageUploaderItemStatus;
  /** Upload progress percentage `[0, 100]` when `status === 'uploading'`. */
  progress?: number;
  /** Optional error message when `status === 'error'`. */
  errorText?: string;
}

export interface ImageUploaderProps {
  /** Current list of selected/uploaded images. */
  items: readonly ImageUploaderItem[];
  /** Called when the user taps the add image button. */
  onAddPress?: () => void;
  /** Called when the user taps remove on an item. */
  onRemove?: (id: string) => void;
  /** Called when the user taps retry on a failed item. */
  onRetry?: (id: string) => void;
  /** Maximum number of allowed images. Defaults to `5`. */
  maxItems?: number;
  /** Field label. */
  label?: string;
  /** Supporting helper text. */
  helperText?: string;
  /** Validation error message. */
  errorText?: string;
  /** Marks the field as required. */
  required?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Shows loading state on the add button. */
  loading?: boolean;
  /** Add button label. Defaults to `'Agregar imagen'`. */
  addLabel?: string;
  /** Empty state message when `items` is empty. Defaults to `'Sin imágenes seleccionadas'`. */
  emptyText?: string;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function ImageUploader({
  items,
  onAddPress,
  onRemove,
  onRetry,
  maxItems = 5,
  label,
  helperText,
  errorText,
  required = false,
  disabled = false,
  loading = false,
  addLabel = 'Agregar imagen',
  emptyText = 'Sin imágenes seleccionadas',
  containerStyle,
  testID,
}: ImageUploaderProps) {
  const { theme } = useTheme();
  const canAdd = !disabled && !loading && items.length < maxItems && Boolean(onAddPress);

  return (
    <FieldContainer
      label={label}
      required={required}
      helperText={helperText}
      errorText={errorText}
      disabled={disabled}
      style={containerStyle}
    >
      <View testID={testID} style={[styles.wrapper, { gap: theme.spacing.sm }]}>
        <View style={styles.topRow}>
          <Button
            testID={testID ? `${testID}-add` : undefined}
            variant="outline"
            size="sm"
            loading={loading}
            disabled={!canAdd}
            onPress={canAdd ? onAddPress : undefined}
          >
            {addLabel}
          </Button>

          <Typography variant="caption" color="baseContent" style={styles.counter}>
            {items.length} / {maxItems}
          </Typography>
        </View>

        {items.length === 0 ? (
          <View
            style={[
              styles.emptyBox,
              {
                borderColor: theme.colors.base300,
                backgroundColor: theme.colors.base200,
                borderRadius: theme.radii.btn,
                padding: theme.spacing.md,
              },
            ]}
          >
            <Typography variant="bodySm" color="baseContent" style={styles.muted}>
              {emptyText}
            </Typography>
          </View>
        ) : (
          <View style={[styles.list, { gap: theme.spacing.sm }]}>
            {items.map((item) => {
              const status = item.status ?? 'done';
              return (
                <View
                  key={item.id}
                  testID={testID ? `${testID}-item-${item.id}` : undefined}
                  style={[
                    styles.itemCard,
                    {
                      backgroundColor: theme.colors.base100,
                      borderColor:
                        status === 'error' ? theme.colors.errorFocus : theme.colors.base300,
                      borderRadius: theme.radii.btn,
                      padding: theme.spacing.sm,
                      gap: theme.spacing.sm,
                    },
                  ]}
                >
                  <Image
                    source={{ uri: item.uri }}
                    accessibilityLabel={item.name ?? 'Imagen adjunta'}
                    style={[styles.thumbnail, { borderRadius: theme.radii.sm }]}
                  />

                  <View style={styles.itemInfo}>
                    <Typography variant="bodySm" weight="medium" numberOfLines={1}>
                      {item.name ?? 'Imagen'}
                    </Typography>

                    {status === 'uploading' ? (
                      <Progress
                        value={item.progress ?? 0}
                        max={100}
                        size="sm"
                        tone="primary"
                        accessibilityLabel="Progreso de subida"
                      />
                    ) : null}

                    {status === 'error' ? (
                      <Typography variant="caption" color="errorFocus" numberOfLines={1}>
                        {item.errorText ?? 'Error al subir'}
                      </Typography>
                    ) : null}
                  </View>

                  <View style={styles.itemActions}>
                    {status === 'error' && onRetry && !disabled ? (
                      <Pressable
                        testID={testID ? `${testID}-retry-${item.id}` : undefined}
                        onPress={() => onRetry(item.id)}
                        accessibilityRole="button"
                        accessibilityLabel={`Reintentar ${item.name ?? 'imagen'}`}
                        style={[
                          styles.actionButton,
                          {
                            minWidth: theme.metrics.minTouchTarget,
                            minHeight: theme.metrics.minTouchTarget,
                            borderRadius: theme.radii.btn,
                          },
                        ]}
                      >
                        <Typography variant="caption" weight="bold" color="primary">
                          Reintentar
                        </Typography>
                      </Pressable>
                    ) : null}

                    {onRemove && !disabled ? (
                      <Pressable
                        testID={testID ? `${testID}-remove-${item.id}` : undefined}
                        onPress={() => onRemove(item.id)}
                        accessibilityRole="button"
                        accessibilityLabel={`Eliminar ${item.name ?? 'imagen'}`}
                        style={[
                          styles.actionButton,
                          {
                            minWidth: theme.metrics.minTouchTarget,
                            minHeight: theme.metrics.minTouchTarget,
                            borderRadius: theme.radii.btn,
                          },
                        ]}
                      >
                        <Typography variant="caption" weight="bold" color="errorFocus">
                          Eliminar
                        </Typography>
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>
    </FieldContainer>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counter: {
    opacity: 0.75,
  },
  emptyBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  muted: {
    opacity: 0.72,
  },
  list: {
    width: '100%',
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  thumbnail: {
    width: 48,
    height: 48,
  },
  itemInfo: {
    flex: 1,
    gap: 4,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
});
