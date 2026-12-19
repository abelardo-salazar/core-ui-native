import React, { useState } from 'react';
import {
  ActionSheet,
  BottomSheet,
  Button,
  Card,
  Dialog,
  Row,
  Stack,
  Typography,
} from '@abelardo-salazar/core-ui-native';

export function OverlaysSection() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [actionSheetOpen, setActionSheetOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [lastAction, setLastAction] = useState('Ninguna acción ejecutada aún');

  return (
    <Card variant="outlined" padding="lg">
      <Stack gap="md">
        <Stack gap="xs">
          <Typography variant="h3">Capa 3 · Overlays y Modales</Typography>
          <Typography variant="bodySm">
            BottomSheet, ActionSheet y Dialog con soporte de teclado, safe-area y foco modal.
          </Typography>
        </Stack>

        <Row gap="sm" wrap>
          <Button variant="primary" size="sm" onPress={() => setSheetOpen(true)}>
            Abrir BottomSheet
          </Button>
          <Button variant="secondary" size="sm" onPress={() => setActionSheetOpen(true)}>
            Abrir ActionSheet
          </Button>
          <Button variant="outline" size="sm" onPress={() => setDialogOpen(true)}>
            Abrir Dialog
          </Button>
        </Row>

        <Typography variant="caption">Última acción: {lastAction}</Typography>

        <BottomSheet
          visible={sheetOpen}
          onClose={() => setSheetOpen(false)}
          title="Detalles del envío"
          subtitle="Resumen de entrega programada"
          showCloseButton
          footer={
            <Button variant="primary" fullWidth onPress={() => setSheetOpen(false)}>
              Entendido
            </Button>
          }
        >
          <Stack gap="sm">
            <Typography variant="bodySm">
              Este BottomSheet respeta las áreas seguras inferiores y permite desplazamiento interno
              cuando el contenido supera la altura máxima.
            </Typography>
          </Stack>
        </BottomSheet>

        <ActionSheet
          visible={actionSheetOpen}
          onClose={() => setActionSheetOpen(false)}
          title="Opciones de documento"
          message="Selecciona una acción para continuar"
          options={[
            {
              key: 'share',
              label: 'Compartir enlace',
              description: 'Copia el enlace público al portapapeles',
              onPress: () => setLastAction('Compartir enlace'),
            },
            {
              key: 'duplicate',
              label: 'Duplicar borrador',
              onPress: () => setLastAction('Duplicar borrador'),
            },
            {
              key: 'delete',
              label: 'Eliminar archivo',
              destructive: true,
              onPress: () => setLastAction('Eliminar archivo'),
            },
          ]}
        />

        <Dialog
          visible={dialogOpen}
          onClose={() => setDialogOpen(false)}
          tone="warning"
          title="Confirmar publicación"
          description="Los cambios serán visibles para todos los usuarios del espacio de trabajo."
          secondaryAction={{
            label: 'Cancelar',
            onPress: () => {
              setLastAction('Publicación cancelada');
              setDialogOpen(false);
            },
          }}
          primaryAction={{
            label: 'Publicar ahora',
            onPress: () => {
              setLastAction('Publicado correctamente');
              setDialogOpen(false);
            },
          }}
        />
      </Stack>
    </Card>
  );
}
