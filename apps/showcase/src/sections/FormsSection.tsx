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
  useThemedStyles,
  type CoreUITheme,
} from '@abelardo-salazar/core-ui-native';

const COUNTRY_OPTIONS = ['México', 'Colombia', 'España', 'Argentina'];

export function FormsSection() {
  const styles = useThemedStyles(createStyles);
  const [name, setName] = useState('');
  const [plan, setPlan] = useState('pro');
  const [countryIndex, setCountryIndex] = useState<number | null>(null);
  const [notifications, setNotifications] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const nameError = showErrors && name.trim().length === 0 ? 'El nombre es obligatorio.' : undefined;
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
          setCountryIndex((prev) =>
            prev === null ? 0 : (prev + 1) % COUNTRY_OPTIONS.length,
          )
        }
      />

      <RadioGroup label="Plan" value={plan} onValueChange={setPlan}>
        <RadioItem value="free" label="Gratis" description="Para pruebas personales" />
        <RadioItem value="pro" label="Profesional" description="Equipos y soporte prioritario" />
      </RadioGroup>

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
