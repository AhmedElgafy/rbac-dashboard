// src/components/ui/Input.tsx

import type { InputPropsI } from "../types/genrale";

export const Input = ({
  id,
  label,
  value,
  error,
  type,
  onChange,
}: InputPropsI) => {
  return (
    <div className="flex flex-col">
      <label htmlFor={id}>{label} :</label>
      <input
        className="border-[.5px] rounded-md h-8 px-3 py-1 border-gray-200"
        onChange={(e) => onChange(e.target.value)}
        value={value || undefined}
        type={type}
      />
      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
};
export default Input;
