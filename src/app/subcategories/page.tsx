import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import SubcategoriesManager from '@/components/SubcategoriesManager';

export default function SubcategoriesPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <SubcategoriesManager />
      </Layout>
    </ProtectedRoute>
  );
}
