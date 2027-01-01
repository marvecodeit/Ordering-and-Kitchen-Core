import { CheckIcon } from "@phosphor-icons/react";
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
      variant={isSelected && isActive ? "soft" : "ghost"}
      size="md"
      type="button"
      fullWidth
      disabled={!isActive}
      aria-pressed={isSelected && isActive}
      onClick={onSelect}
      className={!isActive ? "bg-plum-600/20" : ""}
    >
      <span
        className={`
          flex w-full items-center justify-between
          text-left
          ${isSelected ? "font-semibold" : "font-normal"}
        `}
      >
        <span>{name}</span>
      </span>

      {isActive ? "" : <Badge>Inactive</Badge>}
      {isSelected ? (
        <span className="text-xs font-normal text-ink-soft ">
          <CheckIcon size={14} />{" "}
        </span>
      ) : (
        ""
      )}
    </Button>
  );
}
