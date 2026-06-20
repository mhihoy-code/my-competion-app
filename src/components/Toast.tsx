'use client';

import { toast } from 'sonner';

export const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  if (type === 'success') {
    toast.success(message, { duration: 2800 });
  } else {
    toast.error(message);
  }
};
