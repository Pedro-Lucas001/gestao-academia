import { X, ShieldCheck } from 'lucide-react';
import {
  LEGAL_DOCUMENTS,
  type LegalDocumentId,
} from '../../data/lgpdDocuments.ts';

interface LegalDocumentModalProps {
  documentId: LegalDocumentId | null;
  onClose: () => void;
}

export function LegalDocumentModal({
  documentId,
  onClose,
}: LegalDocumentModalProps) {
  if (!documentId) return null;

  const doc = LEGAL_DOCUMENTS[documentId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-[#18181B] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F97316]/15 text-[#F97316]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="legal-modal-title"
                className="text-base font-semibold text-zinc-100"
              >
                {doc.title}
              </h2>
              <p className="text-xs text-zinc-400">
                Versão {doc.version} • Atualizado em {doc.updatedAt}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors"
            aria-label="Fechar documento"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto px-6 py-5 space-y-5">
          {doc.sections.map((section) => (
            <div
              key={section.heading}
              className="rounded-xl border border-zinc-800/80 bg-[#09090B] p-4"
            >
              <h3 className="text-sm font-semibold text-[#F97316] mb-1.5">
                {section.heading}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-end border-t border-zinc-800 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-[#fb923c] transition-colors"
          >
            Entendi e Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
