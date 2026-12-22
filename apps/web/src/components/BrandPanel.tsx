interface BrandPanelProps {
  headline: string;
}

// The Side Panel for Brand in the sign in page
export function BrandPanel({ headline }: BrandPanelProps) {
  return (
    <aside className="brand">
      <img src="/images/pouring-kettle.png" alt="Pouring Kettle" />
      <div>
        <p className="brand__name">TableTurn</p>
        <p className="brand__headline">{headline}</p>
      </div>
    </aside>
  );
}
