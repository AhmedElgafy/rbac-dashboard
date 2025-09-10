import React from "react";
interface TableI {
  header: string[];
  children: React.ReactNode;
}
function Table({ children, header }: TableI) {
  return (
    <section className="w-full border border-gray-300 rounded-xl overflow-hidden">
      {/* Header */}
      <div
        className="grid bg-gray-100 font-semibold text-sm text-gray-700"
        style={{ gridTemplateColumns: `repeat(${header.length}, 1fr)` }}
      >
        {header.map((col, i) => (
          <div key={i} className="px-3 py-2 border-b border-gray-300">
            {col}
          </div>
        ))}
      </div>
      {/* Body */}
      <div
        className="grid text-sm  *:px-3 space-y-5 mt-4 *:border-[.5] *"
        style={{ gridTemplateColumns: `repeat(${header.length}, 1fr)` }}
      >
        {children}
      </div>
    </section>
  );
}

export default Table;
