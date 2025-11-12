import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import ProductsList from '@/components/ProductsList';

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <ProductsList />
      </Layout>
    </ProtectedRoute>
  );
}
