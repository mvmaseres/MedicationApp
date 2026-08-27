import { EmptyStateScreen } from '@/components/empty-state-screen';

export default function ProfileScreen() {
  return (
    <EmptyStateScreen
      title="Perfil"
      description="No necesitas una cuenta para utilizar la aplicación."
      emptyMessage="La sincronización y las cuentas estarán disponibles más adelante."
    />
  );
}