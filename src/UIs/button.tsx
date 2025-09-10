import cn from "../lib/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded font-medium transition cursor-pointer",
        variant === "primary" && "bg-orange-500 text-white hover:bg-orange-600",
        variant === "secondary" && "bg-gray-200 text-gray-800 hover:bg-gray-300",
        className // user overrides
      )}
      {...props}
    />
  );
}
