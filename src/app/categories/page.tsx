import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import CategoriesManager from '@/components/CategoriesManager';

export default function CategoriesPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <CategoriesManager />
      </Layout>
    </ProtectedRoute>
  );
}

