import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  const rawBaseUrl = process.env.EXPO_BASE_URL ?? '/AncientLife';
  const normalizedBaseUrl =
    rawBaseUrl === '/' ? '' : rawBaseUrl.replace(/\/+$/, '');

  return {
    ...config,
    name: config.name ?? 'Ancient Life: Aethoria',
    slug: config.slug ?? 'ancient-life-aethoria',
    web: {
      ...config.web,
      bundler: 'metro',
      output: 'static',
      favicon: './assets/favicon.png',
    },
    experiments: {
      ...config.experiments,
      typedRoutes: true,
      baseUrl: normalizedBaseUrl,
    },
  };
};
