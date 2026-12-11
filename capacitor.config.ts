import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.codewithhira.aicore',
  appName: 'HIRA AI',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
    backgroundColor: '#05050b'
  }
};

export default config;
