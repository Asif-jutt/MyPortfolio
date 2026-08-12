import { apiClient } from '@/lib/api';
import type { ContactPayload, ContactResponse } from '@/types/api';

export const contactApi = {
  submit: async (payload: ContactPayload): Promise<ContactResponse> => {
    const { data } = await apiClient.post<ContactResponse>('/contact/', payload);
    return data;
  },
};
