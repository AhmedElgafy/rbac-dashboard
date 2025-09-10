import type { InputHTMLAttributes } from "react";

export type ValueI = string | number;
export type InputType = InputHTMLAttributes<HTMLInputElement>["type"];
export interface InputPropsI {
  label: string;
  value: ValueI;
  onChange: (e: ValueI) => void;
  error?: string;
  id: string;
  type: InputType;
}
export interface InputI<T> {
  type: InputType;
  label: string;
  id: keyof T;
  placeholder?: string;
}
export interface LoginPayload {
  email: string;
  password: string;
}
