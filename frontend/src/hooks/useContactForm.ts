import { useMutation } from '@tanstack/react-query';
import { contactApi } from '@/services/contactApi';
import { useToastStore } from '@/stores/useToastStore';
import type { ContactPayload, ContactResponse, ApiError } from '@/types/api';
import type { AxiosError } from 'axios';

export function useContactForm() {
  const showToast = useToastStore((state) => state.showToast);

  return useMutation<ContactResponse, AxiosError<ApiError>, ContactPayload>({
    mutationFn: (data) => contactApi.submit(data),
    onSuccess: () => {
      showToast("Message sent! I'll get back to you soon.", 'success');
    },
    onError: (error) => {
      if (error.response?.status === 429) {
        showToast('Too many messages. Please try again later.', 'warning');
      } else {
        showToast('Something went wrong. Please try again.', 'error');
      }
    },
  });
}
