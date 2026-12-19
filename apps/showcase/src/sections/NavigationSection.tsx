import React, { useState } from 'react';
import {
  BottomTabBar,
  Button,
  Card,
  FAB,
  Row,
  SegmentedControl,
  Stack,
  StickyBottomBar,
  TabPanel,
  Tabs,
  TopAppBar,
  Typography,
} from '@abelardo-salazar/core-ui-native';
import { Bell, Home, Plus, Settings, User } from 'lucide-react-native';

export function NavigationSection() {
  const [activeTab, setActiveTab] = useState('resumen');
  const [activeBottomKey, setActiveBottomKey] = useState('home');
  const [segment, setSegment] = useState('semana');
  const [fabCount, setFabCount] = useState(0);

  return (
    <Card variant="outlined" padding="lg">
      <Stack gap="md">
        <Stack gap="xs">
          <Typography variant="h3">Capa 3 · Navegación y FAB</Typography>
          <Typography variant="bodySm">
            TopAppBar, Tabs (underline/pill), BottomTabBar y FAB normal/extendido.
          </Typography>
        </Stack>

        <TopAppBar
          title="Panel Principal"
          subtitle="Actualizado hace 2 min"
          elevated
          rightActions={
            <Button variant="ghost" size="sm" onPress={() => setFabCount(0)}>
              Reiniciar
            </Button>
          }
        />

        <Tabs
          variant="underline"
          value={activeTab}
          onValueChange={setActiveTab}
          items={[
            { value: 'resumen', label: 'Resumen' },
            { value: 'actividad', label: 'Actividad', badge: 4 },
            { value: 'ajustes', label: 'Ajustes' },
          ]}
        />

        <TabPanel value="resumen" activeValue={activeTab}>
          <Typography variant="bodySm">Vista de resumen general del proyecto.</Typography>
        </TabPanel>
        <TabPanel value="actividad" activeValue={activeTab}>
          <Typography variant="bodySm">4 eventos recientes registrados hoy.</Typography>
        </TabPanel>
        <TabPanel value="ajustes" activeValue={activeTab}>
          <Typography variant="bodySm">Preferencias de notificaciones y tema.</Typography>
        </TabPanel>

        <Tabs
          variant="pill"
          value={activeTab}
          onValueChange={setActiveTab}
          items={[
            { value: 'resumen', label: 'Resumen' },
            { value: 'actividad', label: 'Actividad' },
            { value: 'ajustes', label: 'Ajustes' },
          ]}
        />

        <BottomTabBar
          safeAreaBottom={false}
          activeKey={activeBottomKey}
          onSelect={setActiveBottomKey}
          items={[
            { key: 'home', label: 'Inicio', icon: <Home size={18} color="#302b6e" /> },
            { key: 'alerts', label: 'Alertas', badge: 2, icon: <Bell size={18} color="#302b6e" /> },
            { key: 'profile', label: 'Perfil', icon: <User size={18} color="#302b6e" /> },
            { key: 'settings', label: 'Ajustes', icon: <Settings size={18} color="#302b6e" /> },
          ]}
        />

        <Row gap="md" align="center" wrap>
          <FAB
            icon={<Plus size={20} color="#ffffff" />}
            accessibilityLabel="Agregar elemento"
            onPress={() => setFabCount((c) => c + 1)}
          />
          <FAB
            icon={<Plus size={20} color="#ffffff" />}
            label={`Nuevo (${fabCount})`}
            tone="secondary"
            onPress={() => setFabCount((c) => c + 1)}
          />
        </Row>

        <SegmentedControl
          value={segment}
          onValueChange={setSegment}
          options={[
            { value: 'dia', label: 'Día' },
            { value: 'semana', label: 'Semana' },
            { value: 'mes', label: 'Mes' },
          ]}
        />

        <StickyBottomBar safeAreaBottom={false} elevated>
          <Row justify="space-between" align="center">
            <Typography variant="bodySm" weight="medium">
              Barra fija con safe-area
            </Typography>
            <Button size="sm" onPress={() => setFabCount((c) => c + 1)}>
              Confirmar
            </Button>
          </Row>
        </StickyBottomBar>
      </Stack>
    </Card>
  );
}
