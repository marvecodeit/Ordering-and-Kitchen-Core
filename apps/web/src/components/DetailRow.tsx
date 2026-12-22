interface DetailRowProps {
  label: string;
  value: string;
}

// Contains the default view for signed in station or staff - Default Dashboard
export function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="flex justify-between gap-4 py-3 border-b-2 border-line text-sm md:text-base ">
      <dt className="text-ink-soft ">{label}</dt>
      <dd className="text-right font-semibold ">{value}</dd>
    </div>
  );
}
