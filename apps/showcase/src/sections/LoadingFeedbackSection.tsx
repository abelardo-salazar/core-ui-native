import React, { useState } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import {
  Button,
  NotificationBanner,
  Progress,
  ProgressRing,
  Row,
  SegmentedBar,
  Skeleton,
  Stack,
  StateBoundary,
  Typography,
  useThemedStyles,
  useToast,
  type CoreUITheme,
  type StateBoundaryStatus,
} from '@abelardo-salazar/core-ui-native';

export function LoadingFeedbackSection() {
  const styles = useThemedStyles(createStyles);
  const { show, dismissAll } = useToast();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(65);
  const [showBanner, setShowBanner] = useState(true);
  const [boundaryStatus, setBoundaryStatus] = useState<StateBoundaryStatus>('ready');

  return (
    <Stack gap="md" style={styles.card}>
      <Typography variant="h3">Capa 2 · Carga y progreso</Typography>

      <Row justify="space-between" align="center">
        <Typography variant="label">Skeleton</Typography>
        <Button size="sm" variant="outline" onPress={() => setLoading((prev) => !prev)}>
          {loading ? 'Mostrar contenido' : 'Simular carga'}
        </Button>
      </Row>

      {loading ? (
        <Row gap="md" align="center">
          <Skeleton variant="circle" width={44} height={44} />
          <Stack flex={1}>
            <Skeleton variant="text" lines={2} />
          </Stack>
        </Row>
      ) : (
        <Typography variant="bodySm">
          Contenido cargado con transición limpia desde Skeleton.
        </Typography>
      )}

      <Typography variant="label">Progress y ProgressRing</Typography>
      <Progress value={progress} max={100} label="Progreso de carga" showValue tone="primary" />
      <Progress indeterminate tone="secondary" size="sm" />

      <Typography variant="label">SegmentedBar</Typography>
      <SegmentedBar
        showPercentages
        segments={[
          { id: 'food', label: 'Comida', value: 45, tone: 'primary', formattedValue: '$450' },
          { id: 'rent', label: 'Renta', value: 35, tone: 'secondary', formattedValue: '$350' },
          { id: 'other', label: 'Otros', value: 20, tone: 'accent', formattedValue: '$200' },
        ]}
      />

      <Typography variant="label">StateBoundary</Typography>
      <Row gap="xs" wrap>
        {(['ready', 'loading', 'empty', 'error', 'offline'] as StateBoundaryStatus[]).map((st) => (
          <Button
            key={st}
            size="sm"
            variant={boundaryStatus === st ? 'primary' : 'outline'}
            onPress={() => setBoundaryStatus(st)}
          >
            {st}
          </Button>
        ))}
      </Row>
      <StateBoundary
        status={boundaryStatus}
        emptyTitle="Sin movimientos"
        emptyDescription="Aún no tienes transacciones en este período."
        errorDescription="No se pudieron cargar los datos."
        onRetry={() => setBoundaryStatus('ready')}
      >
        <Typography variant="bodySm">Contenido cargado correctamente.</Typography>
      </StateBoundary>

      <Row gap="md" align="center" wrap>
        <ProgressRing value={progress} showValue tone="primary" label="Actual" />
        <ProgressRing value={100} showValue tone="success" label="Completo" />
        <Row gap="sm">
          <Button
            size="sm"
            variant="outline"
            onPress={() => setProgress((prev) => Math.max(0, prev - 15))}
          >
            -15%
          </Button>
          <Button
            size="sm"
            variant="outline"
            onPress={() => setProgress((prev) => Math.min(100, prev + 15))}
          >
            +15%
          </Button>
        </Row>
      </Row>

      <Typography variant="label">Toast (useToast)</Typography>
      <Row gap="sm" wrap>
        <Button
          size="sm"
          variant="primary"
          onPress={() =>
            show({
              title: 'Cambios guardados',
              description: 'Tu configuración se sincronizó.',
              tone: 'success',
            })
          }
        >
          Toast éxito
        </Button>
        <Button
          size="sm"
          variant="destructive"
          onPress={() =>
            show({
              title: 'Error de red',
              description: 'No se pudo completar la solicitud.',
              tone: 'error',
            })
          }
        >
          Toast error
        </Button>
        <Button size="sm" variant="outline" onPress={dismissAll}>
          Limpiar toasts
        </Button>
      </Row>

      <NotificationBanner
        visible={showBanner}
        title="Recordatorio en primer plano"
        description="Tu sesión programada comienza en 5 minutos."
        tone="info"
        action={{ label: 'Abrir', onPress: () => setShowBanner(false) }}
        onDismiss={() => setShowBanner(false)}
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
