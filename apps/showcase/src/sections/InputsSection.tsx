import React, { useState } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import {
  CurrencyInput,
  FilterBar,
  Input,
  OTPInput,
  Row,
  SearchBar,
  Stack,
  Textarea,
  Typography,
  useThemedStyles,
  type CoreUITheme,
} from '@abelardo-salazar/core-ui-native';

export function InputsSection() {
  const styles = useThemedStyles(createStyles);
  const [search, setSearch] = useState('');
  const [email, setEmail] = useState('');
  const [reps, setReps] = useState('12');
  const [weight, setWeight] = useState('65.5');
  const [notes, setNotes] = useState('');
  const [otp, setOtp] = useState('');
  const [otpCompleted, setOtpCompleted] = useState<string | null>(null);
  const [amount, setAmount] = useState<number | null>(100);
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string | null>('all');

  return (
    <Stack gap="md" style={styles.card}>
      <Typography variant="h3">Capa 1 · Entradas de texto</Typography>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar componentes..."
        cancelLabel="Cancelar"
        onCancel={() => setSearch('')}
      />

      <FilterBar
        searchValue={filterQuery}
        onSearchChange={setFilterQuery}
        searchPlaceholder="Filtrar movimientos..."
        filters={[
          { id: 'all', label: 'Todos', selected: selectedFilter === 'all' },
          { id: 'income', label: 'Ingresos', selected: selectedFilter === 'income' },
          { id: 'expense', label: 'Gastos', selected: selectedFilter === 'expense' },
        ]}
        onFilterPress={(id) => setSelectedFilter(id)}
        onClearAll={() => {
          setFilterQuery('');
          setSelectedFilter(null);
        }}
      />

      <CurrencyInput
        label="Monto con calculadora"
        value={amount}
        onValueChange={setAmount}
        currencySymbol="$"
        currencyCode="USD"
        enableCalculator
        calculatorReferences={[
          { id: 'iva', label: 'IVA', value: 16, hint: '16%' },
          { id: 'tip', label: 'Propina', value: 10, hint: '$10' },
        ]}
        helperText="Toca ÷ dentro del campo para abrir la calculadora."
      />

      <Input
        label="Correo electrónico"
        required
        placeholder="nombre@empresa.com"
        value={email}
        onChangeText={setEmail}
        helperText="Usa tu correo corporativo para recibir notificaciones."
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        label="Campo con error"
        value="valor-invalido"
        errorText="El formato ingresado no es válido."
        editable={false}
      />

      <Textarea
        label="Comentarios adicionales"
        placeholder="Describe el contexto de tu proyecto..."
        value={notes}
        onChangeText={setNotes}
        maxLength={140}
        showCount
      />

      <OTPInput
        label="Código de verificación"
        length={6}
        value={otp}
        onChangeText={(code) => {
          setOtp(code);
          if (code.length < 6) {
            setOtpCompleted(null);
          }
        }}
        onComplete={(code) => setOtpCompleted(code)}
        helperText={otpCompleted ? `Código completado: ${otpCompleted}` : 'Ingresa los 6 dígitos.'}
      />

      <Row gap="sm">
        <Input
          label="Repeticiones"
          size="sm"
          tabularNums
          keyboardType="numeric"
          value={reps}
          onChangeText={setReps}
          placeholder="0"
          containerStyle={{ flex: 1 }}
        />
        <Input
          label="Carga (kg)"
          size="sm"
          tabularNums
          keyboardType="decimal-pad"
          value={weight}
          onChangeText={setWeight}
          placeholder="0.0"
          containerStyle={{ flex: 1 }}
        />
      </Row>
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
