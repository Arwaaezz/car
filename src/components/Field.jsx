import React from "react";

export function Label({ children }) {
  return (
    <label className="block text-sm font-semibold text-gray-900 text-right">
      {children}
    </label>
  );
}

export function TextInput({
  placeholder,
  value,
  onChange,
  type = "text",
  error = false,
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full rounded-2xl px-4 py-3 text-right text-sm outline-none transition
        ${
          error
            ? "border border-red-500 bg-red-50 focus:ring-2 focus:ring-red-500"
            : "border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-blue-500"
        }`}
    />
  );
}

export function SelectInput({
  value,
  onChange,
  placeholder,
  options = [],
  error = false,
}) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`w-full rounded-2xl px-4 py-3 text-right text-sm outline-none transition
        ${
          error
            ? "border border-red-500 bg-red-50 focus:ring-2 focus:ring-red-500"
            : "border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-blue-500"
        }`}
    >
      <option value="">{placeholder}</option>
      {options.map((op) => (
        <option key={op.value} value={op.value}>
          {op.label}
        </option>
      ))}
    </select>
  );
}

export function TextArea({
  placeholder,
  value,
  onChange,
  rows = 4,
  error = false,
}) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className={`w-full resize-none rounded-2xl px-4 py-3 text-right text-sm outline-none transition
        ${
          error
            ? "border border-red-500 bg-red-50 focus:ring-2 focus:ring-red-500"
            : "border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-blue-500"
        }`}
    />
  );
}