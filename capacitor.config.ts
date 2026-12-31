import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.voxlab.studio',
  appName: 'VoxLab',
  webDir: 'public',
  bundledWebRuntime: false,
  android: {
    allowMixedContent: false
  }
};

export default config;
