import React, { useState } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  EmptyState,
  OfflineBanner,
  Row,
  Stack,
  Timeline,
  Typography,
  useThemedStyles,
  type CoreUITheme,
} from '@abelardo-salazar/core-ui-native';

export function IdentityStatusSection() {
  const styles = useThemedStyles(createStyles);
  const [showAlert, setShowAlert] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  return (
    <Stack gap="md" style={styles.card}>
      <Typography variant="h3">Capa 2 · Identidad y estado</Typography>

      <Typography variant="label">Avatar (tamaños y presencia)</Typography>
      <Row gap="md" align="center" wrap>
        <Avatar name="Ana López" size="sm" status="online" tone="primary" />
        <Avatar name="Carlos Ruiz" size="md" status="away" tone="secondary" />
        <Avatar name="María Vega" size="lg" status="busy" tone="accent" />
        <Avatar name="Invitado" size="md" status="offline" tone="neutral" />
      </Row>

      <Typography variant="label">Badge (tonos, outline, contador y dot)</Typography>
      <Row gap="sm" align="center" wrap>
        <Badge label="Primary" tone="primary" />
        <Badge label="Success" tone="success" />
        <Badge label="Warning" tone="warning" />
        <Badge label="Outline" tone="secondary" variant="outline" />
        <Badge count={128} max={99} tone="error" />
        <Badge dot tone="info" />
      </Row>

      <Typography variant="label">Alert y OfflineBanner</Typography>
      {showAlert ? (
        <Alert
          tone="info"
          title="Actualización disponible"
          description="Hay una nueva versión de tokens lista para sincronizar."
          actionLabel="Sincronizar"
          onActionPress={() => {}}
          onDismiss={() => setShowAlert(false)}
        />
      ) : (
        <Button size="sm" variant="outline" onPress={() => setShowAlert(true)}>
          Restaurar alerta
        </Button>
      )}

      <Row gap="sm" align="center">
        <Button size="sm" variant="outline" onPress={() => setIsOffline((prev) => !prev)}>
          {isOffline ? 'Simular conexión' : 'Simular sin conexión'}
        </Button>
      </Row>
      <OfflineBanner visible={isOffline} onRetry={() => setIsOffline(false)} />

      <Typography variant="label">EmptyState</Typography>
      <EmptyState
        compact
        title="Sin notificaciones nuevas"
        description="Cuando recibas actividad reciente aparecerá aquí."
        actionLabel="Actualizar"
        onActionPress={() => {}}
      />

      <Typography variant="label">Timeline</Typography>
      <Timeline
        items={[
          {
            id: '1',
            title: 'Pedido confirmado',
            timestamp: '09:15',
            description: 'Tu orden fue validada correctamente.',
            status: 'completed',
          },
          {
            id: '2',
            title: 'En preparación',
            timestamp: '10:05',
            description: 'Empacando artículos en almacén.',
            status: 'current',
          },
          {
            id: '3',
            title: 'Entrega estimada',
            timestamp: '14:00',
            status: 'upcoming',
          },
        ]}
      />
    </Stack>
  );
}

const createStyles = (theme: CoreUITheme): { card: ViewStyle } => ({
  card: {
    backgroundColor: theme.colors.base200,
    borderRadius: theme.radii.box,
    padding: theme.spacing.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.base300,
  },
});
