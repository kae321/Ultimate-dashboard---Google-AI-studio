import { WebhookConfig } from '../types';

const STORAGE_KEY = 'life_os_webhooks';

export const saveWebhooks = (config: WebhookConfig): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
};

export const loadWebhooks = (): WebhookConfig | null => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
};

export const triggerWebhook = async (url: string, payload: any): Promise<boolean> => {
  if (!url) {
    console.warn('Webhook triggered but URL is empty', payload);
    return false;
  }
  
  try {
    // In a real scenario, this would be a fetch call. 
    // For this generation, we simulate the network request.
    console.log(`[POST] ${url}`, payload);
    // await fetch(url, { method: 'POST', body: JSON.stringify(payload) });
    return true;
  } catch (error) {
    console.error('Webhook failed', error);
    return false;
  }
};