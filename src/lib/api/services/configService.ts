
import { httpClient } from '../httpClient';

export type AppConfig = {
  features: {
    enabledFeatures: string[];
    courseCommentsEnabled: boolean;
    certificatesEnabled: boolean;
  };
  ui: {
    primaryColor: string;
    logoUrl: string;
    platformName: string;
  };
};

export const configService = {
  /**
   * Get application configuration
   */
  async getAppConfig() {
    return httpClient.get<AppConfig>('/config');
  }
};
