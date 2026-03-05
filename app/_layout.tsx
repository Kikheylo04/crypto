import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../global.css';

import { CryptoProvider } from '@/context/CryptoContext';

export default function RootLayout() {
  return (
    <CryptoProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* details/[id] se maneja dentro del Stack de (tabs)/market */}
        <Stack.Screen name="details/[id]" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="light" />
    </CryptoProvider>
  );
}
