import React, { useState } from 'react';
import {
  Card,
  Combobox,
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

export function AdvancedSelectionSection() {
  const [plan, setPlan] = useState<string>('pro');
  const [multiPlans, setMultiPlans] = useState<string[]>(['starter', 'pro']);
  const [city, setCity] = useState<string | undefined>('cdmx');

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
      </Stack>
    </Card>
  );
}
