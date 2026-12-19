import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Badge, type BadgeTone } from '../Badge';
import { Button } from '../Button';
import { Progress } from '../Progress';
import { Typography } from '../Typography';
import { FieldContainer } from '../_internal/FieldContainer';

export type DocumentItemStatus = 'idle' | 'uploading' | 'done' | 'error';

export interface DocumentItem {
  /** Unique item identifier. */
  id: string;
  /** Visible file name (e.g. `'reporte.pdf'`). */
  name: string;
  /** Optional file URI. */
  uri?: string;
  /** Optional MIME type. */
  mimeType?: string;
  /** Optional file size in bytes. */
  size?: number;
  /** Optional explicit extension badge override (e.g. `'PDF'`, `'CSV'`, `'XLSX'`). */
  extension?: string;
  /** Upload status. Defaults to `'done'`. */
  status?: DocumentItemStatus;
  /** Upload progress percentage `[0, 100]` when `status === 'uploading'`. */
  progress?: number;
  /** Optional error message when `status === 'error'`. */
  errorText?: string;
}

export interface DocumentPickerProps {
  /** Current list of selected/uploaded documents. */
  items: readonly DocumentItem[];
  /** Called when the user taps the pick document button. */
  onPickPress?: () => void;
  /** Called when the user taps remove on an item. */
  onRemove?: (id: string) => void;
  /** Called when the user taps retry on a failed item. */
  onRetry?: (id: string) => void;
  /** Maximum number of allowed documents. Defaults to `5`. */
  maxItems?: number;
  /** Optional hint listing accepted formats (e.g. `'PDF, CSV, XLSX'`). */
  acceptLabel?: string;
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
  /** Shows loading state on the pick button. */
  loading?: boolean;
  /** Pick button label. Defaults to `'Adjuntar archivo'`. */
  pickLabel?: string;
  /** Empty state message when `items` is empty. Defaults to `'Sin archivos seleccionados'`. */
  emptyText?: string;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

function getExtension(item: DocumentItem): string {
  if (item.extension && item.extension.trim().length > 0) {
    return item.extension.replace(/^\./, '').toUpperCase();
  }
  const lastDot = item.name.lastIndexOf('.');
  if (lastDot !== -1 && lastDot < item.name.length - 1) {
    return item.name.slice(lastDot + 1).toUpperCase();
  }
  return 'FILE';
}

function getExtensionTone(ext: string): BadgeTone {
  if (ext === 'PDF') {
    return 'error';
  }
  if (ext === 'CSV' || ext === 'XLSX' || ext === 'XLS') {
    return 'success';
  }
  return 'info';
}

export function formatFileSize(bytes?: number): string | undefined {
  if (bytes === undefined || !Number.isFinite(bytes) || bytes < 0) {
    return undefined;
  }
  if (bytes < 1024) {
    return `${Math.round(bytes)} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

export function DocumentPicker({
  items,
  onPickPress,
  onRemove,
  onRetry,
  maxItems = 5,
  acceptLabel,
  label,
  helperText,
  errorText,
  required = false,
  disabled = false,
  loading = false,
  pickLabel = 'Adjuntar archivo',
  emptyText = 'Sin archivos seleccionados',
  containerStyle,
  testID,
}: DocumentPickerProps) {
  const { theme } = useTheme();
  const canPick = !disabled && !loading && items.length < maxItems && Boolean(onPickPress);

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
            testID={testID ? `${testID}-pick` : undefined}
            variant="outline"
            size="sm"
            loading={loading}
            disabled={!canPick}
            onPress={canPick ? onPickPress : undefined}
          >
            {pickLabel}
          </Button>

          <View style={[styles.metaRow, { gap: theme.spacing.sm }]}>
            {acceptLabel ? (
              <Typography variant="caption" color="baseContentMuted">
                {acceptLabel}
              </Typography>
            ) : null}
            <Typography variant="caption" color="baseContentMuted" tabularNums>
              {items.length} / {maxItems}
            </Typography>
          </View>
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
            <Typography variant="bodySm" color="baseContentMuted">
              {emptyText}
            </Typography>
          </View>
        ) : (
          <View style={[styles.list, { gap: theme.spacing.sm }]}>
            {items.map((item) => {
              const status = item.status ?? 'done';
              const extension = getExtension(item);
              const sizeText = formatFileSize(item.size);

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
                  <Badge
                    testID={testID ? `${testID}-badge-${item.id}` : undefined}
                    label={extension}
                    tone={getExtensionTone(extension)}
                    variant="outline"
                    size="sm"
                  />

                  <View style={styles.itemInfo}>
                    <Typography variant="bodySm" weight="medium" numberOfLines={1}>
                      {item.name}
                    </Typography>

                    {sizeText ? (
                      <Typography variant="caption" color="baseContentMuted" tabularNums>
                        {sizeText}
                      </Typography>
                    ) : null}

                    {status === 'uploading' ? (
                      <Progress
                        testID={testID ? `${testID}-progress-${item.id}` : undefined}
                        value={item.progress ?? 0}
                        max={100}
                        size="sm"
                        tone="primary"
                        accessibilityLabel={`Progreso de subida de ${item.name}`}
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
                        accessibilityLabel={`Reintentar ${item.name}`}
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
                        accessibilityLabel={`Eliminar ${item.name}`}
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

export const FileInput = DocumentPicker;
export type FileInputProps = DocumentPickerProps;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    width: '100%',
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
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
