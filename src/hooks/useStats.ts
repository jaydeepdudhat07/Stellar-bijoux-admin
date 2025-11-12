import { useQuery } from '@tanstack/react-query';
import api from '@/utils/api';

export const useStats = () => {
  return useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const [categories, subcategories, stones, products] = await Promise.all([
        api.get('/categories'),
        api.get('/subcategories'),
        api.get('/stones'),
        api.get('/products'),
      ]);

      return {
        categories: categories.data.length,
        subcategories: subcategories.data.length,
        stones: stones.data.length,
        products: products.data.length,
      };
    },
  });
};

