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
      className="absolute right-2 top-1/2 -translate-y-1/2 flex min-h-10 min-w-12 items-center justify-center rounded-md bg-transparent text-plum-700 cursor-pointer transition-colors duration-200 hover:bg-plum-700/5 focus-visible:outline-2 focus-visible:outline-plum-600 disabled:cursor-not-allowed disabled:opacity-50 "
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
