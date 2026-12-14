import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { ActionSheet } from '../components/ActionSheet';
import { BottomSheet } from '../components/BottomSheet';
import { Dialog } from '../components/Dialog';
import { Typography } from '../components/Typography';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 3: Overlays & Modals', () => {
  describe('BottomSheet', () => {
    it('does not render content when visible is false and closes on backdrop press', () => {
      const onClose = jest.fn();
      const { queryByText, rerender, getByTestId, getByText } = renderWithTheme(
        <BottomSheet visible={false} onClose={onClose} title="Opciones" testID="sheet">
          <Typography>Contenido del sheet</Typography>
        </BottomSheet>,
      );

      expect(queryByText('Contenido del sheet')).toBeNull();

      rerender(
        <CoreUIProvider initialMode="light">
          <BottomSheet visible onClose={onClose} title="Opciones" testID="sheet">
            <Typography>Contenido del sheet</Typography>
          </BottomSheet>
        </CoreUIProvider>,
      );

      expect(getByText('Contenido del sheet')).toBeTruthy();
      expect(getByTestId('sheet').props.accessibilityViewIsModal).toBe(true);

      fireEvent.press(getByTestId('sheet-backdrop', { includeHiddenElements: true }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('ignores backdrop press when dismissible is false', () => {
      const onClose = jest.fn();
      const { getByTestId } = renderWithTheme(
        <BottomSheet visible dismissible={false} onClose={onClose} title="Bloqueado" testID="sheet">
          <Typography>Fijo</Typography>
        </BottomSheet>,
      );

      fireEvent.press(getByTestId('sheet-backdrop', { includeHiddenElements: true }));
      expect(onClose).not.toHaveBeenCalled();
    });

    it('renders cleanly with enableDragToDismiss disabled and custom threshold', () => {
      const onClose = jest.fn();
      const { getByText } = renderWithTheme(
        <BottomSheet
          visible
          onClose={onClose}
          title="Sin arrastre"
          enableDragToDismiss={false}
          dragDismissThreshold={120}
          testID="sheet-no-drag"
        >
          <Typography>Contenido fijo</Typography>
        </BottomSheet>,
      );

      expect(getByText('Contenido fijo')).toBeTruthy();
    });
  });

  describe('ActionSheet', () => {
    it('triggers enabled option and closes, while ignoring disabled option', () => {
      const onClose = jest.fn();
      const onEdit = jest.fn();
      const onDelete = jest.fn();

      const { getByTestId } = renderWithTheme(
        <ActionSheet
          visible
          onClose={onClose}
          title="Acciones"
          testID="actions"
          options={[
            { key: 'edit', label: 'Editar', onPress: onEdit, testID: 'opt-edit' },
            {
              key: 'delete',
              label: 'Eliminar',
              destructive: true,
              disabled: true,
              onPress: onDelete,
              testID: 'opt-delete',
            },
          ]}
        />,
      );

      fireEvent.press(getByTestId('opt-delete'));
      expect(onDelete).not.toHaveBeenCalled();

      fireEvent.press(getByTestId('opt-edit'));
      expect(onEdit).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Dialog', () => {
    it('renders actions and handles primary/secondary presses', () => {
      const onClose = jest.fn();
      const onConfirm = jest.fn();
      const onCancel = jest.fn();

      const { getByTestId, getByText } = renderWithTheme(
        <Dialog
          visible
          onClose={onClose}
          title="Confirmar eliminación"
          description="Esta acción no se puede deshacer."
          tone="error"
          testID="dialog"
          primaryAction={{ label: 'Eliminar', onPress: onConfirm, testID: 'btn-confirm' }}
          secondaryAction={{ label: 'Cancelar', onPress: onCancel, testID: 'btn-cancel' }}
        />,
      );

      expect(getByText('Confirmar eliminación')).toBeTruthy();
      expect(getByTestId('dialog').props.accessibilityViewIsModal).toBe(true);

      fireEvent.press(getByTestId('btn-cancel'));
      expect(onCancel).toHaveBeenCalledTimes(1);

      fireEvent.press(getByTestId('btn-confirm'));
      expect(onConfirm).toHaveBeenCalledTimes(1);
    });
  });
});
