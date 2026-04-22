import { LoadingSpinner } from "@/components/LoadingSpinner";

// Placeholder — will be replaced by ExpensesPage agent
export default function ExpensesPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <LoadingSpinner />
        <p className="mt-4 text-muted-foreground text-sm">Loading expenses…</p>
      </div>
    </div>
  );
}
