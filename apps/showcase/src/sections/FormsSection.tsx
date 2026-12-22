import React, { useState } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import {
  Button,
  CheckboxField,
  Divider,
  Input,
  RadioGroup,
  RadioItem,
  Row,
  SelectionField,
  Stack,
  SwitchField,
  Typography,
  VisualRadioGroup,
  useThemedStyles,
  type CoreUITheme,
  type VisualRadioOption,
} from '@abelardo-salazar/core-ui-native';

const COUNTRY_OPTIONS = ['México', 'Colombia', 'España', 'Argentina'];

const CATEGORY_OPTIONS: VisualRadioOption[] = [
  {
    value: 'food',
    label: 'Comida',
    icon: <Typography variant="body">🍔</Typography>,
    color: '#ef4444',
  },
  {
    value: 'home',
    label: 'Hogar',
    icon: <Typography variant="body">🏠</Typography>,
    color: '#3b82f6',
  },
  {
    value: 'transport',
    label: 'Transporte',
    icon: <Typography variant="body">🚗</Typography>,
    color: '#f59e0b',
  },
  {
    value: 'health',
    label: 'Salud',
    icon: <Typography variant="body">💊</Typography>,
    color: 'success',
  },
  {
    value: 'travel',
    label: 'Viajes',
    icon: <Typography variant="body">✈️</Typography>,
    color: '#8b5cf6',
  },
  {
    value: 'fun',
    label: 'Ocio',
    icon: <Typography variant="body">🎮</Typography>,
    color: '#ec4899',
  },
];

const PRIORITY_OPTIONS: VisualRadioOption[] = [
  { value: 'low', label: 'Baja', color: 'success' },
  { value: 'medium', label: 'Media', color: 'warning' },
  { value: 'high', label: 'Alta', color: 'error' },
  { value: 'archived', label: 'Archivada', color: 'neutral', disabled: true },
];

export function FormsSection() {
  const styles = useThemedStyles(createStyles);
  const [name, setName] = useState('');
  const [plan, setPlan] = useState('pro');
  const [category, setCategory] = useState('food');
  const [priority, setPriority] = useState('medium');
  const [countryIndex, setCountryIndex] = useState<number | null>(null);
  const [notifications, setNotifications] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const nameError =
    showErrors && name.trim().length === 0 ? 'El nombre es obligatorio.' : undefined;
  const termsError =
    showErrors && !acceptedTerms ? 'Debes aceptar los términos para continuar.' : undefined;

  const handleSubmit = () => {
    setShowErrors(true);
    if (name.trim().length === 0 || !acceptedTerms) {
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 350);
  };

  const handleReset = () => {
    setName('');
    setPlan('pro');
    setCountryIndex(null);
    setNotifications(true);
    setAcceptedTerms(false);
    setShowErrors(false);
    setSubmitted(false);
  };

  return (
    <Stack gap="md" style={styles.card}>
      <Typography variant="h3">Capa 1 · Controles de selección y formulario</Typography>

      <Input
        label="Nombre completo"
        required
        placeholder="Ej. Ana Martínez"
        value={name}
        onChangeText={setName}
        errorText={nameError}
      />

      <SelectionField
        label="País"
        placeholder="Selecciona un país"
        value={countryIndex !== null ? COUNTRY_OPTIONS[countryIndex] : undefined}
        helperText="Pulsa para alternar entre países de ejemplo."
        onPress={() =>
          setCountryIndex((prev) => (prev === null ? 0 : (prev + 1) % COUNTRY_OPTIONS.length))
        }
      />

      <RadioGroup label="Plan" value={plan} onValueChange={setPlan}>
        <RadioItem value="free" label="Gratis" description="Para pruebas personales" />
        <RadioItem value="pro" label="Profesional" description="Equipos y soporte prioritario" />
      </RadioGroup>

      <VisualRadioGroup
        label="Categoría (grid)"
        variant="grid"
        options={CATEGORY_OPTIONS}
        value={category}
        onChange={setCategory}
        maxVisible={4}
        fullWidth
      />

      <VisualRadioGroup
        label="Prioridad (pills)"
        variant="pills"
        options={PRIORITY_OPTIONS}
        value={priority}
        onChange={setPriority}
        fullWidth
      />

      <SwitchField
        label="Notificaciones push"
        description="Recibe alertas de actividad en tu dispositivo"
        checked={notifications}
        onCheckedChange={setNotifications}
      />

      <CheckboxField
        label="Acepto los términos y condiciones"
        checked={acceptedTerms}
        onCheckedChange={setAcceptedTerms}
        errorText={termsError}
      />

      <Divider />

      {submitted ? (
        <Stack gap="sm">
          <Typography variant="label" color="secondary">
            Formulario enviado correctamente para {name}.
          </Typography>
          <Button variant="outline" onPress={handleReset}>
            Reiniciar formulario
          </Button>
        </Stack>
      ) : (
        <Row gap="sm" wrap>
          <Button variant="primary" loading={submitting} onPress={handleSubmit}>
            Enviar solicitud
          </Button>
          <Button variant="ghost" onPress={handleReset}>
            Limpiar
          </Button>
        </Row>
      )}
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
