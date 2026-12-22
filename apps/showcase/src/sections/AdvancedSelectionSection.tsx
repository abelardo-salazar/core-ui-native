import React, { useState } from 'react';
import { View } from 'react-native';
import {
  Card,
  ColorPicker,
  Combobox,
  IconPicker,
  PickerField,
  Select,
  Stack,
  Typography,
} from '@abelardo-salazar/core-ui-native';

const PLAN_OPTIONS = [
  { value: 'starter', label: 'Plan Inicial', description: 'Ideal para proyectos personales' },
  { value: 'pro', label: 'Plan Profesional', description: 'Equipos en crecimiento' },
  { value: 'enterprise', label: 'Plan Empresarial', description: 'Soporte dedicado 24/7' },
] as const;

const CITY_OPTIONS = [
  { value: 'cdmx', label: 'Ciudad de México', description: 'México', keywords: ['mexico', 'df'] },
  { value: 'bog', label: 'Bogotá', description: 'Colombia', keywords: ['colombia'] },
  { value: 'mad', label: 'Madrid', description: 'España', keywords: ['espana'] },
  { value: 'lim', label: 'Lima', description: 'Perú', keywords: ['peru'] },
  { value: 'scl', label: 'Santiago', description: 'Chile', keywords: ['chile'] },
] as const;

const ICON_OPTIONS = [
  { value: 'star', label: 'Estrella', icon: '★' },
  { value: 'home', label: 'Inicio', icon: '⌂' },
  { value: 'heart', label: 'Favorito', icon: '♥' },
  { value: 'bell', label: 'Alerta', icon: '🔔' },
  { value: 'cart', label: 'Compras', icon: '🛒' },
  { value: 'card', label: 'Tarjeta', icon: '💳' },
  { value: 'gift', label: 'Regalo', icon: '🎁' },
  { value: 'bolt', label: 'Energía', icon: '⚡' },
  { value: 'music', label: 'Música', icon: '♪' },
  { value: 'camera', label: 'Cámara', icon: '📷' },
  { value: 'plane', label: 'Viaje', icon: '✈' },
  { value: 'coffee', label: 'Café', icon: '☕' },
] as const;

export function AdvancedSelectionSection() {
  const [plan, setPlan] = useState<string>('pro');
  const [multiPlans, setMultiPlans] = useState<string[]>(['starter', 'pro']);
  const [city, setCity] = useState<string | undefined>('cdmx');
  const [color, setColor] = useState<string>('primary');
  const [icon, setIcon] = useState<string>('star');

  return (
    <Card variant="outlined" padding="lg">
      <Stack gap="md">
        <Stack gap="xs">
          <Typography variant="h3">Capa 3 · Selección Avanzada</Typography>
          <Typography variant="bodySm">
            Select / PickerField y Combobox con búsqueda en vivo y limpieza opcional.
          </Typography>
        </Stack>

        <Select
          label="Plan de suscripción (Select)"
          options={PLAN_OPTIONS}
          value={plan}
          onValueChange={setPlan}
          helperText={`Valor seleccionado: ${plan}`}
        />

        <PickerField
          label="Alias PickerField (vacío)"
          options={[]}
          emptyText="No hay elementos disponibles por ahora"
        />

        <Combobox
          label="Ciudad de operación (Combobox)"
          options={CITY_OPTIONS}
          value={city}
          onValueChange={setCity}
          clearable
          helperText={`Ciudad activa: ${city ?? 'ninguna'}`}
        />

        <Select
          multiple
          label="Planes múltiples (Select multiple)"
          options={PLAN_OPTIONS}
          value={multiPlans}
          onValueChange={setMultiPlans}
          helperText={`Seleccionados: ${multiPlans.length}`}
        />

        <View style={{ width: '100%', maxWidth: 320, alignSelf: 'center' }}>
          <Card variant="outlined" padding="md">
            <Stack gap="md">
              <Typography variant="label" weight="bold">
                Modal de ancho fijo (fullWidth)
              </Typography>
              <ColorPicker label="Color" value={color} onChange={setColor} fullWidth columns={4} />
              <IconPicker
                label="Ícono (con scroll)"
                options={ICON_OPTIONS}
                value={icon}
                onChange={setIcon}
                fullWidth
                columns={4}
                maxHeight={156}
              />
            </Stack>
          </Card>
        </View>
      </Stack>
    </Card>
  );
}
