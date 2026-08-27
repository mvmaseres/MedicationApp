import { EmptyStateScreen } from '@/components/empty-state-screen';

export default function RemindersScreen() {
  return (
    <EmptyStateScreen
      title="Recordatorios"
      description="Consulta los próximos avisos de toma de medicación."
      emptyMessage="Todavía no has creado ningún recordatorio."
    />
  );
}