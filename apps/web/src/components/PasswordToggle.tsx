import { EyeClosedIcon, EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";

interface PasswordToggleProps {
  visible: boolean;
  onToggle: () => void;
  onBlur: () => void;
  disabled?: boolean;
  hasInteract: boolean;
}

export function PasswordToggle({
  visible,
  onToggle,
  onBlur,
  disabled,
  hasInteract,
}: PasswordToggleProps) {
  return (
    <button
      type="button"
      className="absolute right-1.5 top-2.5 flex min-h-10 min-w-16 items-center justify-center text-plum-700 bg-transparent border-none cursor-pointer"
      onClick={onToggle}
      onBlur={onBlur}
      aria-label={visible ? "Hide password" : "Show password"}
      aria-pressed={visible}
      disabled={disabled}
    >
      {visible ? (
        <EyeIcon size={20} />
      ) : hasInteract ? (
        <EyeSlashIcon size={20} />
      ) : (
        <EyeClosedIcon size={20} />
      )}
    </button>
  );
}
