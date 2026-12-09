import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: [
    'react',
    'react-native',
    'react-native-safe-area-context',
    'react-native-reanimated',
    'react-native-gesture-handler',
    'lucide-react-native',
    'react-native-svg',
  ],
});
