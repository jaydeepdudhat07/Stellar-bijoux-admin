import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import StonesManager from '@/components/StonesManager';

export default function StonesPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <StonesManager />
      </Layout>
    </ProtectedRoute>
  );
}
