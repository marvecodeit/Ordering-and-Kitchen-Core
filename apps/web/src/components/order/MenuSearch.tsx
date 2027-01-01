import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Input } from "../Input";

interface MenuSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function MenuSearch({ value, onChange }: MenuSearchProps) {
  return (
    <Input
      label="Search menu items"
      hideLabel
      noMargin
      inputSize="md"
      type="search"
      placeholder="Search item name or code"
      autoComplete="off"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      leadingIcon={<MagnifyingGlassIcon size={20} />}
      inputClassName="bg-cream-50"
    />
  );
}
