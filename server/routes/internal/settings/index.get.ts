import { callFastApiAsNitro } from '@@/server/services/auth.service';
import { readPublicData } from '@@/server/services/public-cache';

type SettingsEnvelope = {
  status?: string;
  body?: Record<string, unknown>;
};

export default defineEventHandler(async (event) => {
  try {
    return await readPublicData('settings', async () => {
      const response = await callFastApiAsNitro<SettingsEnvelope>(event, '/api/settings/', { method: 'GET' });
      if (response.status !== 'success' || !response.body || typeof response.body !== 'object' || Array.isArray(response.body)) {
        throw new Error('Invalid settings response from backend');
      }
      return response.body;
    });
  }
  catch (error) {
    console.error('Settings request failed', error);
    return {};
  }
});
