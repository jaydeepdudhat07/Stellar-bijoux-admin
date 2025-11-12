import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import SettingsForm from '@/components/SettingsForm';

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <SettingsForm />
      </Layout>
    </ProtectedRoute>
  );
}
