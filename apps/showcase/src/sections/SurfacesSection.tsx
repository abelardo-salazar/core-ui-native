import React, { useState } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AspectRatio,
  Avatar,
  Badge,
  Card,
  Image,
  ListItem,
  Row,
  ScrollRow,
  SectionHeader,
  Stack,
  StatCard,
  Typography,
  useThemedStyles,
  type CoreUITheme,
} from '@abelardo-salazar/core-ui-native';

export function SurfacesSection() {
  const styles = useThemedStyles(createStyles);
  const [selectedRow, setSelectedRow] = useState('design');
  const [showAllHint, setShowAllHint] = useState(false);

  return (
    <Stack gap="md" style={styles.card}>
      <Typography variant="h3">Capa 2 · Superficies, listas y medios</Typography>

      <SectionHeader
        title="Tarjetas (Card)"
        subtitle="Variantes outlined, filled y elevated"
        actionLabel={showAllHint ? 'Ocultar nota' : 'Ver nota'}
        onActionPress={() => setShowAllHint((prev) => !prev)}
      />

      {showAllHint ? (
        <Typography variant="caption" color="primary">
          Las tarjetas presionables mantienen objetivo táctil mínimo de 44×44 pt.
        </Typography>
      ) : null}

      <Row gap="sm" wrap>
        <Card variant="outlined" padding="md" style={styles.miniCard}>
          <Typography variant="label">Outlined</Typography>
          <Typography variant="caption">Borde sutil base300</Typography>
        </Card>
        <Card variant="filled" padding="md" style={styles.miniCard}>
          <Typography variant="label">Filled</Typography>
          <Typography variant="caption">Superficie base200</Typography>
        </Card>
        <Card variant="elevated" padding="md" style={styles.miniCard}>
          <Typography variant="label">Elevated</Typography>
          <Typography variant="caption">Sombra + base100</Typography>
        </Card>
      </Row>

      <SectionHeader title="Lista interactiva (ListItem)" />
      <Card variant="outlined" padding="none">
        <ListItem
          title="Sistema de diseño"
          subtitle="Tokens y componentes nativos"
          leading={<Avatar name="Core UI" size="sm" tone="primary" />}
          trailing={<Badge label="v0.2" tone="primary" size="sm" />}
          selected={selectedRow === 'design'}
          showChevron
          divider
          onPress={() => setSelectedRow('design')}
        />
        <ListItem
          title="Accesibilidad WCAG 2.2 AA"
          subtitle="Contraste ≥ 4.5:1 y lectores de pantalla"
          leading={<Avatar name="A11y" size="sm" tone="secondary" />}
          trailing={<Badge count={3} tone="success" size="sm" />}
          selected={selectedRow === 'a11y'}
          showChevron
          onPress={() => setSelectedRow('a11y')}
        />
      </Card>

      <SectionHeader title="Carrusel horizontal (ScrollRow + AspectRatio + Image)" />
      <ScrollRow gap="sm">
        <Card variant="outlined" padding="sm" style={styles.mediaCard}>
          <AspectRatio ratio={16 / 9}>
            <Image
              alt="Vista previa sin conexión"
              fallback={<Typography variant="caption">Respaldo visual 16:9</Typography>}
            />
          </AspectRatio>
        </Card>
        <Card variant="outlined" padding="sm" style={styles.mediaCard}>
          <AspectRatio ratio={16 / 9}>
            <Image
              source={{ uri: 'https://invalid.example/broken.png' }}
              alt="Imagen con error"
              fallback={<Typography variant="caption">Fallback automático</Typography>}
            />
          </AspectRatio>
        </Card>
      </ScrollRow>

      <SectionHeader title="KPIs y Acordeón" subtitle="StatCard y Accordion (v0.2.0)" />

      <Row gap="sm">
        <StatCard
          label="Aforo en vivo"
          value="84%"
          delta="+6%"
          deltaTone="success"
          tone="primary"
          size="sm"
          style={{ flex: 1 }}
        />
        <StatCard
          label="Sesiones hoy"
          value={128}
          delta="-2%"
          deltaTone="warning"
          tone="secondary"
          size="sm"
          style={{ flex: 1 }}
        />
      </Row>

      <Accordion type="single" collapsible defaultValue="faq-1">
        <AccordionItem value="faq-1">
          <AccordionTrigger subtitle="Accesibilidad y contraste">
            ¿Cumple WCAG 2.2 AA?
          </AccordionTrigger>
          <AccordionContent>
            <Typography variant="bodySm">
              Sí. Todos los pares semánticos alcanzan contraste ≥ 4.5:1 y área táctil ≥ 44 pt.
            </Typography>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-2">
          <AccordionTrigger>¿Requiere NativeWind?</AccordionTrigger>
          <AccordionContent>
            <Typography variant="bodySm">
              No. Utiliza StyleSheet nativo y CoreUIProvider con tokens tipados.
            </Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Stack>
  );
}

const createStyles = (
  theme: CoreUITheme,
): { card: ViewStyle; miniCard: ViewStyle; mediaCard: ViewStyle } => ({
  card: {
    backgroundColor: theme.colors.base200,
    borderRadius: theme.radii.box,
    padding: theme.spacing.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.base300,
  },
  miniCard: {
    minWidth: 140,
    flex: 1,
  },
  mediaCard: {
    width: 220,
  },
});
