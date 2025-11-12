import { useMutation } from '@tanstack/react-query';
import api from '@/utils/api';
import { setAuth, removeAuth } from '@/utils/auth';

interface LoginData {
  username: string;
  password: string;
}

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: LoginData) => {
      const response = await api.post('/auth/login', data);
      return response.data;
    },
    onSuccess: (data) => {
      setAuth(data.token, data);
    },
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      removeAuth();
    },
  });
};

