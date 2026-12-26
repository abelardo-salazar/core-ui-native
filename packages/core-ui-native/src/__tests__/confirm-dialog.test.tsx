import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { ConfirmDialog } from '../components/ConfirmDialog';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('ConfirmDialog', () => {
  it('invokes onConfirm, onClose, and optional secondaryAction', () => {
    const onConfirm = jest.fn();
    const onClose = jest.fn();
    const onArchive = jest.fn();

    const { getByTestId } = renderWithTheme(
      <ConfirmDialog
        testID="confirm"
        visible
        onClose={onClose}
        title="Eliminar proyecto"
        description="Esta acción es irreversible."
        tone="destructive"
        confirmLabel="Eliminar"
        cancelLabel="Cancelar"
        secondaryAction={{ label: 'Archivar', onPress: onArchive }}
        onConfirm={onConfirm}
      />,
    );

    fireEvent.press(getByTestId('confirm-secondary'));
    expect(onArchive).toHaveBeenCalledTimes(1);

    fireEvent.press(getByTestId('confirm-confirm'));
    expect(onConfirm).toHaveBeenCalledTimes(1);

    fireEvent.press(getByTestId('confirm-cancel'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('blocks backdrop dismissal and disables actions while isPending is true', () => {
    const onConfirm = jest.fn();
    const onClose = jest.fn();
    const onArchive = jest.fn();

    const { getByTestId, getByText } = renderWithTheme(
      <ConfirmDialog
        testID="confirm-pending"
        visible
        onClose={onClose}
        title="Eliminando"
        pendingLabel="Eliminando..."
        isPending
        secondaryAction={{ label: 'Archivar', onPress: onArchive }}
        onConfirm={onConfirm}
      />,
    );

    expect(getByText('Eliminando...')).toBeTruthy();

    fireEvent.press(getByTestId('confirm-pending-backdrop', { includeHiddenElements: true }));
    fireEvent.press(getByTestId('confirm-pending-cancel'));
    fireEvent.press(getByTestId('confirm-pending-secondary'));
    fireEvent.press(getByTestId('confirm-pending-confirm'));

    expect(onClose).not.toHaveBeenCalled();
    expect(onArchive).not.toHaveBeenCalled();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('renders errorMessage inline with alert accessibility role and assertive live region', () => {
    const { getByTestId, getByText } = renderWithTheme(
      <ConfirmDialog
        testID="confirm-error"
        visible
        onClose={jest.fn()}
        title="Guardar cambios"
        errorMessage="No se pudo completar la operación."
        onConfirm={jest.fn()}
      />,
    );

    const errorNode = getByTestId('confirm-error-error');
    expect(errorNode.props.accessibilityRole).toBe('alert');
    expect(errorNode.props.accessibilityLiveRegion).toBe('assertive');
    expect(getByText('No se pudo completar la operación.')).toBeTruthy();
  });
});
