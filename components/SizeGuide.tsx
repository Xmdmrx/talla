"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

type Row = {
  size: { label: string };
  chest: number | null;
  waist: number | null;
  hips: number | null;
  shoulder: number | null;
  sleeve: number | null;
  totalLength: number | null;
  pantsLength: number | null;
};

const COLS: { key: keyof Row; label: string }[] = [
  { key: "chest", label: "chest" },
  { key: "waist", label: "waist" },
  { key: "hips", label: "hips" },
  { key: "shoulder", label: "shoulder" },
  { key: "sleeve", label: "sleeve" },
  { key: "totalLength", label: "totalLength" },
  { key: "pantsLength", label: "pantsLength" },
] as const;

export default function SizeGuide({
  rows,
  dict,
}: {
  rows: Row[];
  dict: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  if (rows.length === 0) return null;

  const usedCols = COLS.filter((c) => rows.some((r) => r[c.key] != null));
  const labels: Record<string, string> = {
    chest: dict.product.chest,
    waist: dict.product.waist,
    hips: dict.product.hips,
    shoulder: dict.product.shoulder,
    sleeve: dict.product.sleeve,
    totalLength: dict.product.totalLength,
    pantsLength: dict.product.pantsLength,
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="link-underline text-sm text-burgundy"
      >
        📏 {dict.product.sizeGuide}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-auto bg-ivory p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xl text-burgundy">{dict.product.sizeGuide}</h3>
              <button onClick={() => setOpen(false)} className="text-2xl leading-none text-charcoal/50 hover:text-burgundy">
                ×
              </button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-beige text-xs text-charcoal/60">
                  <th className="py-2 text-start">{dict.product.size}</th>
                  {usedCols.map((c) => (
                    <th key={c.key} className="py-2 text-start">{labels[c.label]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.size.label} className="border-b border-beige/60">
                    <td className="py-2 font-medium">{r.size.label}</td>
                    {usedCols.map((c) => (
                      <td key={c.key} className="py-2 text-charcoal/75">
                        {r[c.key] != null ? `${r[c.key]} ${dict.product.cm}` : "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-charcoal/50">
              {dict.product.cm} — {new Date().getFullYear()}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
