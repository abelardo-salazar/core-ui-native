import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  Ubuntu_400Regular,
  Ubuntu_500Medium,
  Ubuntu_700Bold,
} from '@expo-google-fonts/ubuntu';
import {
  CoreUIProvider,
  ToastProvider,
  type CoreUIThemeOverride,
} from '@abelardo-salazar/core-ui-native';

import { ShowcaseContent } from './src/ShowcaseContent';

const CLIENT_DEMO_OVERRIDE: CoreUIThemeOverride = {
  colors: {
    primary: '#0f766e',
    primaryFocus: '#115e59',
    primaryContent: '#ffffff',
    secondary: '#b45309',
    secondaryFocus: '#92400e',
    secondaryContent: '#ffffff',
    accent: '#4338ca',
    accentFocus: '#3730a3',
    accentContent: '#ffffff',
  },
  radii: {
    box: 20,
    btn: 12,
  },
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
  });
  const [useClientOverride, setUseClientOverride] = useState(false);

  return (
    <SafeAreaProvider>
      <CoreUIProvider
        initialMode="system"
        themeOverride={useClientOverride ? CLIENT_DEMO_OVERRIDE : undefined}
      >
        <ToastProvider placement="bottom" maxVisible={3}>
          <ShowcaseContent
            fontsLoaded={fontsLoaded}
            useClientOverride={useClientOverride}
            onToggleClientOverride={() => setUseClientOverride((prev) => !prev)}
          />
        </ToastProvider>
      </CoreUIProvider>
    </SafeAreaProvider>
  );
}
