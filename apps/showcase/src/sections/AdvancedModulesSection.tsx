import React, { useState } from 'react';
import {
  Calendar,
  Card,
  DatePicker,
  ImageUploader,
  Stack,
  Typography,
  type ImageUploaderItem,
} from '@abelardo-salazar/core-ui-native';
import { BarChart, DonutChart, LineChart } from '@abelardo-salazar/core-ui-native/charts';

const INITIAL_IMAGES: ImageUploaderItem[] = [
  {
    id: 'img-1',
    uri: 'https://picsum.photos/seed/coreui1/200/200',
    name: 'portada.jpg',
    status: 'done',
  },
  {
    id: 'img-2',
    uri: 'https://picsum.photos/seed/coreui2/200/200',
    name: 'factura.png',
    status: 'error',
    errorText: 'Error de red',
  },
];

export function AdvancedModulesSection() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date(2026, 11, 9));
  const [images, setImages] = useState<ImageUploaderItem[]>(INITIAL_IMAGES);
  const [selectedBar, setSelectedBar] = useState<string>('mar');
  const [selectedLine, setSelectedLine] = useState<string>('v');

  const handleAddImage = () => {
    const nextId = `img-${images.length + 1}`;
    setImages((prev) => [
      ...prev,
      {
        id: nextId,
        uri: `https://picsum.photos/seed/${nextId}/200/200`,
        name: `adjunto-${prev.length + 1}.jpg`,
        status: 'done',
      },
    ]);
  };

  const handleRetryImage = (id: string) => {
    setImages((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'done', errorText: undefined } : item,
      ),
    );
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <Card variant="outlined" padding="lg">
      <Stack gap="lg">
        <Stack gap="xs">
          <Typography variant="h3">Capa 3 · Módulos Avanzados y Gráficas</Typography>
          <Typography variant="bodySm">
            DatePicker, Calendar, ImageUploader y subpath @abelardo-salazar/core-ui-native/charts.
          </Typography>
        </Stack>

        <DatePicker
          label="Fecha de entrega (DatePicker)"
          value={selectedDate}
          onChange={setSelectedDate}
          clearable
        />

        <Calendar value={selectedDate} onChange={setSelectedDate} />

        <ImageUploader
          label="Evidencia fotográfica"
          items={images}
          maxItems={4}
          onAddPress={handleAddImage}
          onRetry={handleRetryImage}
          onRemove={handleRemoveImage}
          helperText="Máximo 4 imágenes adjuntas."
        />

        <Stack gap="sm">
          <Typography variant="label">Ventas mensuales (BarChart)</Typography>
          <BarChart
            selectedKey={selectedBar}
            onSelect={(datum) => setSelectedBar(datum.key)}
            valueFormatter={(v) => `${v}%`}
            data={[
              { key: 'ene', label: 'Ene', value: 42 },
              { key: 'feb', label: 'Feb', value: 68 },
              { key: 'mar', label: 'Mar', value: 94, tone: 'secondary' },
              { key: 'abr', label: 'Abr', value: 76 },
            ]}
          />
        </Stack>

        <Stack gap="sm">
          <Typography variant="label">Tendencia semanal (LineChart)</Typography>
          <LineChart
            tone="accent"
            selectedKey={selectedLine}
            onSelect={(datum) => setSelectedLine(datum.key)}
            valueFormatter={(v) => `${v} pts`}
            data={[
              { key: 'l', label: 'Lun', value: 18 },
              { key: 'm', label: 'Mar', value: 26 },
              { key: 'x', label: 'Mié', value: 22 },
              { key: 'j', label: 'Jue', value: 35 },
              { key: 'v', label: 'Vie', value: 41 },
            ]}
          />
        </Stack>

        <Stack gap="sm">
          <Typography variant="label">Distribución de canales (DonutChart)</Typography>
          <DonutChart
            centerValue="1,240"
            centerLabel="sesiones totales"
            data={[
              { key: 'ios', label: 'iOS', value: 560, tone: 'primary' },
              { key: 'android', label: 'Android', value: 480, tone: 'secondary' },
              { key: 'web', label: 'Web', value: 200, tone: 'accent' },
            ]}
          />
        </Stack>
      </Stack>
    </Card>
  );
}
