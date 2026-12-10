import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  Divider,
  Row,
  Screen,
  Spacer,
  Stack,
  Typography,
  VisuallyHidden,
  useTheme,
  useThemedStyles,
  type ColorSchemeMode,
  type CoreUITheme,
} from '@abelardo-salazar/core-ui-native';

import { ActionsSection } from './sections/ActionsSection';
import { AdvancedModulesSection } from './sections/AdvancedModulesSection';
import { AdvancedSelectionSection } from './sections/AdvancedSelectionSection';
import { FormsSection } from './sections/FormsSection';
import { IdentityStatusSection } from './sections/IdentityStatusSection';
import { InputsSection } from './sections/InputsSection';
import { LoadingFeedbackSection } from './sections/LoadingFeedbackSection';
import { NavigationSection } from './sections/NavigationSection';
import { OverlaysSection } from './sections/OverlaysSection';
import { SurfacesSection } from './sections/SurfacesSection';

interface ShowcaseContentProps {
  fontsLoaded: boolean;
  useClientOverride: boolean;
  onToggleClientOverride: () => void;
}

const MODE_OPTIONS: readonly { label: string; value: ColorSchemeMode }[] = [
  { label: 'Sistema', value: 'system' },
  { label: 'Claro', value: 'light' },
  { label: 'Oscuro', value: 'dark' },
];

export function ShowcaseContent({
  fontsLoaded,
  useClientOverride,
  onToggleClientOverride,
}: ShowcaseContentProps) {
  const { theme, mode, resolvedScheme, setMode } = useTheme();
  const styles = useThemedStyles(createStyles);

  const colorTokens: readonly { name: string; hex: string; contentHex?: string }[] = [
    { name: 'primary', hex: theme.colors.primary, contentHex: theme.colors.primaryContent },
    { name: 'secondary', hex: theme.colors.secondary, contentHex: theme.colors.secondaryContent },
    { name: 'accent', hex: theme.colors.accent, contentHex: theme.colors.accentContent },
    { name: 'neutral', hex: theme.colors.neutral, contentHex: theme.colors.neutralContent },
    { name: 'base200', hex: theme.colors.base200, contentHex: theme.colors.baseContent },
    { name: 'base300', hex: theme.colors.base300, contentHex: theme.colors.baseContent },
    { name: 'info', hex: theme.colors.info, contentHex: theme.colors.infoContent },
    { name: 'success', hex: theme.colors.success, contentHex: theme.colors.successContent },
    { name: 'warning', hex: theme.colors.warning, contentHex: theme.colors.warningContent },
    { name: 'error', hex: theme.colors.error, contentHex: theme.colors.errorContent },
  ];

  return (
    <Screen scroll padding="lg" testID="showcase-screen">
      <Stack gap="xl">
        <Stack gap="xs">
          <Typography variant="display" color="primary">
            Core UI Native
          </Typography>
          <Typography variant="bodySm" color="baseContent">
            Catálogo Capa 0 + Capa 1 + Capa 2 + Capa 3 · Esquema activo: {resolvedScheme} · Fuente
            Ubuntu: {fontsLoaded ? 'cargada' : 'respaldo del sistema'}
          </Typography>
        </Stack>

        <Stack gap="sm" style={styles.card}>
          <Typography variant="h3">Modo de tema</Typography>
          <Row gap="sm" wrap>
            {MODE_OPTIONS.map((option) => {
              const selected = mode === option.value;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => setMode(option.value)}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`Cambiar tema a ${option.label}`}
                  style={[styles.pillButton, selected && styles.pillButtonActive]}
                >
                  <Typography variant="label" color={selected ? 'primaryContent' : 'baseContent'}>
                    {option.label}
                  </Typography>
                </Pressable>
              );
            })}
          </Row>

          <Divider />

          <Row justify="space-between" align="center" gap="md">
            <Stack flex={1} gap="xs">
              <Typography variant="label">Override de marca de cliente</Typography>
              <Typography variant="caption">
                Demuestra personalización en vivo sin perder tokens semánticos.
              </Typography>
            </Stack>
            <Pressable
              onPress={onToggleClientOverride}
              accessibilityRole="button"
              accessibilityState={{ selected: useClientOverride }}
              accessibilityLabel="Alternar override de marca de cliente"
              style={[styles.pillButton, useClientOverride && styles.pillButtonActive]}
            >
              <Typography
                variant="label"
                color={useClientOverride ? 'primaryContent' : 'baseContent'}
              >
                {useClientOverride ? 'Demo Cliente' : 'Marca Core UI'}
              </Typography>
            </Pressable>
          </Row>
        </Stack>

        <Stack gap="sm" style={styles.card}>
          <Typography variant="h3">Tokens de color</Typography>
          <Row gap="sm" wrap>
            {colorTokens.map((token) => (
              <View key={token.name} style={[styles.swatch, { backgroundColor: token.hex }]}>
                <Typography
                  variant="caption"
                  weight="bold"
                  style={{ color: token.contentHex ?? theme.colors.baseContent }}
                >
                  {token.name}
                </Typography>
                <Typography
                  variant="caption"
                  style={{ color: token.contentHex ?? theme.colors.baseContent }}
                >
                  {token.hex}
                </Typography>
              </View>
            ))}
          </Row>
        </Stack>

        <Stack gap="sm" style={styles.card}>
          <Typography variant="h3">Escala tipográfica (Ubuntu)</Typography>
          <Typography variant="display">Display 32/40</Typography>
          <Typography variant="h1">Heading 1 · 28/36</Typography>
          <Typography variant="h2">Heading 2 · 24/32</Typography>
          <Typography variant="h3">Heading 3 · 20/28</Typography>
          <Typography variant="h4">Heading 4 · 18/26</Typography>
          <Typography variant="body">Body · 16/24 texto principal legible.</Typography>
          <Typography variant="bodySm">BodySm · 14/20 texto secundario.</Typography>
          <Typography variant="caption">Caption · 12/16 metadatos y notas.</Typography>
        </Stack>

        <Stack gap="sm" style={styles.card}>
          <Typography variant="h3">Layout y accesibilidad</Typography>
          <Row align="center" gap="sm">
            <Typography variant="label">Inicio</Typography>
            <Spacer />
            <Typography variant="caption">Espaciador flexible</Typography>
          </Row>
          <Divider />
          <Typography variant="bodySm">
            El siguiente texto incluye contenido solo para lectores de pantalla:
          </Typography>
          <VisuallyHidden>
            <Typography variant="bodySm">
              Información adicional anunciada únicamente por VoiceOver o TalkBack.
            </Typography>
          </VisuallyHidden>
        </Stack>

        <ActionsSection />
        <InputsSection />
        <FormsSection />
        <SurfacesSection />
        <IdentityStatusSection />
        <LoadingFeedbackSection />
        <OverlaysSection />
        <AdvancedSelectionSection />
        <NavigationSection />
        <AdvancedModulesSection />
      </Stack>
    </Screen>
  );
}

const createStyles = (theme: CoreUITheme) => ({
  card: {
    backgroundColor: theme.colors.base200,
    borderRadius: theme.radii.box,
    padding: theme.spacing.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.base300,
  },
  pillButton: {
    minHeight: theme.metrics.minTouchTarget,
    minWidth: theme.metrics.minTouchTarget,
    paddingHorizontal: theme.spacing.lg,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    borderRadius: theme.radii.btn,
    backgroundColor: theme.colors.base300,
  },
  pillButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  swatch: {
    minWidth: 104,
    padding: theme.spacing.sm,
    borderRadius: theme.radii.btn,
  },
});
