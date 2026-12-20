import React, { useState } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import {
  Button,
  Chip,
  CopyButton,
  QuantityStepper,
  Row,
  Stack,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Typography,
  useThemedStyles,
  type CoreUITheme,
} from '@abelardo-salazar/core-ui-native';

const INITIAL_TAGS = ['React Native', 'Expo', 'WCAG 2.2', 'TypeScript'];

export function ActionsSection() {
  const styles = useThemedStyles(createStyles);
  const [selectedChip, setSelectedChip] = useState<string>('React Native');
  const [tags, setTags] = useState<string[]>(INITIAL_TAGS);
  const [boldOn, setBoldOn] = useState(false);
  const [align, setAlign] = useState<string | undefined>('left');
  const [filters, setFilters] = useState<string[]>(['ios']);
  const [quantity, setQuantity] = useState(2);

  return (
    <Stack gap="md" style={styles.card}>
      <Typography variant="h3">Capa 1 · Acciones y selección</Typography>

      <Typography variant="label">Button (variantes y estados)</Typography>
      <Row gap="sm" wrap>
        <Button variant="primary" onPress={() => {}}>
          Primary
        </Button>
        <Button variant="secondary" onPress={() => {}}>
          Secondary
        </Button>
        <Button variant="accent" onPress={() => {}}>
          Accent
        </Button>
        <Button variant="outline" onPress={() => {}}>
          Outline
        </Button>
        <Button variant="ghost" onPress={() => {}}>
          Ghost
        </Button>
        <Button variant="destructive" onPress={() => {}}>
          Destructive
        </Button>
      </Row>

      <Row gap="sm" wrap>
        <Button size="sm" onPress={() => {}}>
          Pequeño
        </Button>
        <Button size="md" loading onPress={() => {}}>
          Cargando
        </Button>
        <Button size="md" disabled onPress={() => {}}>
          Deshabilitado
        </Button>
        <CopyButton value="0102-0304-05" label="Copiar cuenta" onCopy={() => {}} />
      </Row>

      <Typography variant="label">Chip (seleccionable y descartable)</Typography>
      <Row gap="sm" wrap>
        {tags.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            selected={selectedChip === tag}
            onPress={() => setSelectedChip(tag)}
            onDismiss={() => setTags((prev) => prev.filter((item) => item !== tag))}
          />
        ))}
        {tags.length < INITIAL_TAGS.length ? (
          <Button size="sm" variant="outline" onPress={() => setTags(INITIAL_TAGS)}>
            Restaurar chips
          </Button>
        ) : null}
      </Row>

      <Typography variant="label">Toggle y ToggleGroup</Typography>
      <Row gap="sm" wrap align="center">
        <Toggle pressed={boldOn} onPressedChange={setBoldOn}>
          Negrita
        </Toggle>
        <ToggleGroup type="single" value={align} onValueChange={setAlign}>
          <ToggleGroupItem value="left">Izquierda</ToggleGroupItem>
          <ToggleGroupItem value="center">Centro</ToggleGroupItem>
          <ToggleGroupItem value="right">Derecha</ToggleGroupItem>
        </ToggleGroup>
      </Row>

      <ToggleGroup type="multiple" value={filters} onValueChange={setFilters}>
        <ToggleGroupItem value="ios">iOS</ToggleGroupItem>
        <ToggleGroupItem value="android">Android</ToggleGroupItem>
        <ToggleGroupItem value="web">Web</ToggleGroupItem>
      </ToggleGroup>

      <Typography variant="label">QuantityStepper</Typography>
      <QuantityStepper
        value={quantity}
        min={1}
        max={10}
        onValueChange={setQuantity}
        label="Cantidad de licencias"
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
