"use client";
export default function CopyButton({ text }: { text: string }) {
  return <button className="text-xs rounded bg-slate-200 px-2 py-1" onClick={() => navigator.clipboard.writeText(text)}>复制</button>;
}
