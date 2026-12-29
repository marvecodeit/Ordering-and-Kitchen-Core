import { Badge } from "../Badge";
import { Button } from "../Button";

interface CafeOptionProps {
  name: string;
  code: string;
  isSelected?: boolean;
  isActive?: boolean;
  onSelect: () => void;
}

export function CafeOption({
  name,
  code,
  isSelected = false,
  isActive = true,
  onSelect,
}: CafeOptionProps) {
  return (
    <Button
      variant={isSelected ? 'soft' : 'ghost'}
      size='md'
      type="button"
      disabled={!isActive}
      aria-pressed={isSelected}
      onClick={onSelect}
    >
      <span className={`
          flex w-full items-center justify-between
          text-left
          ${isSelected ? "font-semibold" : "font-normal"}
        `}>
          <span>{name}</span>
        </span>

      {isActive ? (
        <span className="text-xs font-normal text-ink-soft">{code}</span>
      ) : (
        <Badge>Inactive</Badge>
      )}
    </Button>
  );
}
