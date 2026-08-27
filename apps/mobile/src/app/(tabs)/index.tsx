import { EmptyStateScreen } from '@/components/empty-state-screen';

export default function MedicationScreen() {
  return (
    <EmptyStateScreen
      title="Medicación"
      description="Consulta y administra los medicamentos guardados en el dispositivo."
      emptyMessage="Todavía no has añadido ninguna medicación."
    />
  );
}