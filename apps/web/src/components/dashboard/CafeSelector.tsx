import { useId } from "react";
import { Modal } from "../Modal";
import { Button } from "../Button";
import { XIcon } from "@phosphor-icons/react";
import { CafeOption } from "./CafeOption";
import { Cafe } from "../../types";

interface CafeSelectorProps {
  isOpen: boolean;
  cafes: readonly Cafe[];
  selectedCafe: string | null;
  onSelect: (cafe: string | null) => void;
  onClose: () => void;
}

export function CafeSelector({
  isOpen,
  cafes,
  selectedCafe,
  onSelect,
  onClose,
}: CafeSelectorProps) {
  const titleId = useId();

  return (
    <Modal isOpen={isOpen} onClose={onClose} titleId={titleId} position="right">
      <div className="flex items-center justify-between gap-3">
        <h2 id={titleId} className="font-playfair text-2xl text-ink">
          Choose a cafe
        </h2>

        <Button
          variant="quiet"
          size="sm"
          fullWidth={false}
          onClick={onClose}
          aria-label="Close cafe selector"
          className="py-3 border-plum-700/20 "
        >
          Close
          <XIcon size={20} aria-hidden="true" className="hidden " />
        </Button>
      </div>

      <p className="my-4 text-xs text-ink-soft">
        <span className="text-[10px] uppercase tracking-widest">
          Current view:
        </span>{" "}
        <span className="font-medium">{selectedCafe ?? "All cafes"}</span>
      </p>

      <div className="space-y-1 border-t border-line/20 pt-2">
        <CafeOption
          name="All cafes"
          code="Group"
          isSelected={selectedCafe === null}
          onSelect={() => onSelect(null)}
        />

        {cafes.map((cafe) => (
          <CafeOption
            key={cafe.id}
            name={cafe.name}
            code={cafe.code}
            isActive={cafe.active}
            isSelected={selectedCafe === cafe.name}
            onSelect={() => onSelect(cafe.name)}
          />
        ))}
      </div>
    </Modal>
  );
}
