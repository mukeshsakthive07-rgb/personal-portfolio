import { Award, ExternalLink, Eye } from "lucide-react";

export default function CertificateCard({
  certificate,
  onPreview,
}) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-purple-500/40">
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-2xl bg-purple-500/10 p-4 text-purple-400">
          <Award size={30} />
        </div>

        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
          {certificate.category}
        </span>
      </div>

      <h2 className="mt-6 text-xl font-semibold text-white">
        {certificate.title}
      </h2>

      <p className="mt-2 text-purple-400">
        {certificate.issuer}
      </p>

      {certificate.issueDate && (
        <p className="mt-2 text-sm text-zinc-500">
          Issued: {certificate.issueDate}
        </p>
      )}

      <p className="mt-4 text-sm leading-6 text-zinc-400">
        {certificate.description}
      </p>

      {certificate.credentialId && (
        <p className="mt-4 break-all text-xs text-zinc-500">
          Credential ID: {certificate.credentialId}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {certificate.image && (
          <button
            type="button"
            onClick={() => onPreview(certificate)}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-sm text-white hover:bg-purple-500"
          >
            <Eye size={17} />
            Preview
          </button>
        )}

        {certificate.verificationUrl && (
          <a
            href={certificate.verificationUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:border-purple-500"
          >
            <ExternalLink size={17} />
            Verify
          </a>
        )}
      </div>
    </article>
  );
}
