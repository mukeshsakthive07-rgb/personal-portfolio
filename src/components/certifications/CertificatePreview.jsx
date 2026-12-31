import { X } from "lucide-react";

export default function CertificatePreview({
  certificate,
  onClose,
}) {
  if (!certificate) return null;

  const isPDF = certificate.image
    ?.toLowerCase()
    .endsWith(".pdf");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={certificate.title}
        className="relative w-full max-w-4xl rounded-3xl border border-white/10 bg-[#111114] p-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-white">
            {certificate.title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="rounded-xl p-2 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {isPDF ? (
          <iframe
            src={certificate.image}
            title={certificate.title}
            className="h-[65vh] w-full rounded-xl bg-white"
          />
        ) : (
          <img
            src={certificate.image}
            alt={certificate.title}
            className="max-h-[70vh] w-full rounded-xl object-contain"
          />
        )}
      </div>
    </div>
  );
}
