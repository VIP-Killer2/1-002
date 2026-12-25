
export const config = {
  appName: 'ДБР CHERNIHIV RP',
  apiUrl: import.meta.env.VITE_API_URL || '',
  defaultLanguage: 'uk',
  supportedLanguages: ['uk', 'ru'] as const
};

export type Language = typeof config.supportedLanguages[number];
