import { useMemo } from 'react';
import { Printer, X } from 'lucide-react';

function buildQrGrid(seedText) {
  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const cells = [];
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inTopLeft = r < 7 && c < 7;
      const inTopRight = r < 7 && c >= size - 7;
      const inBottomLeft = r >= size - 7 && c < 7;
      let filled = false;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        const border = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const center = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        filled = border || center;
      } else {
        hash = (hash * 1664525 + 1013904223 + r * 31 + c * 17) >>> 0;
        filled = (hash & 1) === 1;
      }
      if (filled) cells.push({ r, c });
    }
  }
  return { size, cells };
}

export default function QrLabelModal({ open, asset, onClose }) {
  const qr = useMemo(() => buildQrGrid(`${asset?.id || ''}:${asset?.serial || ''}`), [asset]);

  if (!open || !asset) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="pg-card w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Asset QR Label</h2>
            <p className="text-xs text-gray-500">Printable property tag for {asset.id}</p>
          </div>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 rounded-2xl border-2 border-dashed border-gray-300 bg-white flex items-center gap-4">
          <svg
            width="112"
            height="112"
            viewBox={`0 0 ${qr.size} ${qr.size}`}
            className="shrink-0 bg-white p-1.5 border border-gray-200 rounded-lg"
            aria-label={`QR label for ${asset.id}`}
          >
            {qr.cells.map((cell, i) => (
              <rect key={i} x={cell.c} y={cell.r} width="1" height="1" fill="#111827" />
            ))}
          </svg>
          <div className="min-w-0 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-600">
              Progience ITAM
            </div>
            <div className="text-base font-extrabold text-gray-900 font-mono-code">{asset.id}</div>
            <div className="text-xs font-semibold text-gray-800 truncate">{asset.name}</div>
            <div className="text-[11px] text-gray-500 font-mono-code truncate">SN: {asset.serial}</div>
            <div className="text-[11px] text-gray-500 truncate">{asset.location}</div>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-5">
          <button type="button" onClick={onClose} className="pg-btn-ghost">Close</button>
          <button type="button" onClick={() => window.print()} className="pg-btn-primary">
            <Printer className="w-4 h-4" />
            Print Label
          </button>
        </div>
      </div>
    </div>
  );
}
